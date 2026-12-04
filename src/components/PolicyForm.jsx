import { useState } from 'react'
import { DIRECTIVES, validate } from '../csp'

export default function PolicyForm({ items, onAdd }) {
  const [directive, setDirective] = useState('script-src')
  const [source, setSource] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const message = validate(directive, source, items)
    if (message) return setError(message)
    onAdd({ id: `${directive}:${source.trim()}`, directive, source: source.trim() })
    setSource('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="directive">Что ограничиваем</label>
      <select id="directive" value={directive} onChange={(e) => setDirective(e.target.value)}>
        {DIRECTIVES.map((d) => <option key={d} value={d}>{d}</option>)}
      </select>
      <label htmlFor="source">Что разрешаем</label>
      <input id="source" value={source} placeholder="'self' или https://example.com" aria-invalid={error ? 'true' : 'false'} aria-describedby="source-error"
        onChange={(e) => { setSource(e.target.value); setError('') }} />
      <p id="source-error" className="field-error" role="alert">{error}</p>
      <button type="submit">Добавить правило</button>
    </form>
  )
}
