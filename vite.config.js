import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { portfolio } from './src/portfolio.js'

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        return html.replaceAll('__TITLE__', escape(portfolio.name + ' | ' + portfolio.role))
          .replaceAll('__INTRO__', escape(portfolio.name + ' — ' + portfolio.educationLine + '. ' + portfolio.intro))
      },
    },
  ],
})
