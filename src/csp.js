// Чистая логика без React: её легко читать и тестировать.
export const DIRECTIVES = ['default-src', 'script-src', 'style-src', 'img-src', 'connect-src', 'object-src', 'base-uri', 'form-action', 'frame-ancestors']

const SOURCE = /^('self'|'none'|'unsafe-inline'|'unsafe-eval'|data:|https:|\*|https:\/\/[a-z0-9.-]+\.[a-z]{2,}(:\d+)?)$/i

export function validate(directive, source, items) {
  const s = source.trim()
  if (!s) return "Введите источник, например 'self'"
  if (!SOURCE.test(s)) return "Допустимо: 'self', 'none', data:, https: или адрес вида https://example.com"
  const same = items.filter((i) => i.directive === directive)
  if (same.some((i) => i.source === s)) return 'Этот источник уже добавлен'
  if (s === "'none'" && same.length > 0) return "'none' нельзя сочетать с другими источниками"
  if (same.some((i) => i.source === "'none'")) return "У этой директивы уже стоит 'none'"
  return ''
}

export function buildPolicy(items) {
  return DIRECTIVES.filter((d) => items.some((i) => i.directive === d))
    .map((d) => `${d} ${items.filter((i) => i.directive === d).map((i) => i.source).join(' ')}`)
    .join('; ')
}

export function getWarnings(items) {
  const has = (s) => items.some((i) => i.source === s)
  const out = []
  if (has("'unsafe-inline'")) out.push("'unsafe-inline' разрешает любые inline-скрипты — защита от XSS почти не работает.")
  if (has("'unsafe-eval'")) out.push("'unsafe-eval' разрешает eval() — это частый путь для атаки.")
  if (has('*')) out.push('* разрешает любой источник — чужой код пройдёт.')
  return out
}

const sourcesOf = (d, items) => {
  const list = items.filter((i) => i.directive === d).map((i) => i.source)
  return list.length ? list : null
}

// Атака блокируется, если для её директивы есть правило и в нём нет источника, который её пропускает.
export function isBlocked(attack, items) {
  const list = sourcesOf(attack.directive, items) ?? (attack.fallback ? sourcesOf('default-src', items) : null)
  if (!list) return false
  return !list.some((s) => attack.bypass.includes(s))
}

export const SECURE_PRESET = [
  ['default-src', "'self'"], ['script-src', "'self'"], ['style-src', "'self'"], ['connect-src', "'self'"],
  ['object-src', "'none'"], ['base-uri', "'self'"], ['form-action', "'self'"], ['frame-ancestors', "'none'"],
].map(([directive, source]) => ({ id: `${directive}:${source}`, directive, source }))
