# Конструктор CSP

Учебный мини-проект: интерактивный конструктор заголовка **Content-Security-Policy** (CSP).
CSP говорит браузеру, откуда можно загружать скрипты, стили и данные. Всё остальное браузер блокирует,
поэтому внедрённый чужой код (XSS) не выполняется. Проект собирает политику из правил и показывает,
какие из 8 типовых атак она остановит, а какие пропустит.

**Ссылка на сайт:** _вставьте ссылку после публикации_

## Запуск
```
npm install
npm run dev        # разработка
npm run build      # сборка в dist/
npm run preview    # проверка собранной версии (с включённой CSP)
```

## Что проверяет проект
- React + Vite, 5 компонентов с props (PolicyForm, DirectiveList, PolicyOutput, AttackList, AttackCard)
- useState для данных; список правил и атак выводится через map с key
- Форма с контролируемыми полями и проверкой ввода (`src/csp.js`, функция `validate`)
- fetch сценариев атак (`public/attacks.json`) с состояниями loading, error и empty
- Нет реальных брендов, секретов и localStorage; адреса атак используют зарезервированный домен `evil.test`

## Защита самого сайта
Собранный сайт защищён CSP: `script-src 'self'`, без inline-скриптов и eval. Политика добавляется в `index.html`
при сборке (`vite.config.js`) и дублируется заголовками в `public/_headers` для Netlify.

## Публикация
**Netlify:** New site from Git, build command `npm run build`, publish directory `dist`.
**GitHub Pages:** `npm run build`, затем опубликовать содержимое `dist/` (например, через GitHub Actions или ветку gh-pages).
Параметр `base: './'` в `vite.config.js` уже подходит для обоих вариантов.
