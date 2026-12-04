import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Политика для собранного сайта. В режиме dev её не добавляем: Vite использует inline-скрипты для HMR.
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"

const cspMeta = {
  name: 'csp-meta',
  transformIndexHtml(html, ctx) {
    if (ctx.server) return html
    return html.replace('<head>', `<head><meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
  },
}

// base './' работает и на Netlify, и на GitHub Pages (в любом репозитории)
export default defineConfig({ base: './', plugins: [react(), cspMeta] })
