/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Performance pass on the built index.html:
//  - inlines the (small) CSS so nothing blocks rendering,
//  - preloads the two fonts used above the fold and the hero image.
function htmlPerf() {
  return {
    name: 'html-perf',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return html
        const base = ctx.server ? '/' : process.env.VITE_BASE || '/JennyMorales/'
        const tags = []
        // Inline CSS
        for (const [file, asset] of Object.entries(bundle)) {
          if (!file.endsWith('.css')) continue
          const css = String(asset.source)
          const re = new RegExp(`<link[^>]+href="[^"]*${file.split('/').pop()}"[^>]*>`)
          html = html.replace(re, '')
          tags.push({ tag: 'style', children: css, injectTo: 'head' })
        }
        const preload = (file, as, type) => ({
          tag: 'link',
          attrs: { rel: 'preload', as, href: base + file, ...(type ? { type, crossorigin: '' } : {}) },
          injectTo: 'head-prepend',
        })
        for (const file of Object.keys(bundle)) {
          if (/lato-400-.*\.woff2$/.test(file) || /montserrat-var-.*\.woff2$/.test(file)) {
            tags.push(preload(file, 'font', 'font/woff2'))
          }
           if (/jenny-main-720-.*\.webp$/.test(file)) {
            tags.push({
              tag: 'link',
              attrs: { rel: 'preload', as: 'image', href: base + file, fetchpriority: 'high' },
              injectTo: 'head-prepend',
            })
          }
        }
        return { html, tags }
      },
    },
  }
}

// Copies index.html to 404.html after build so GitHub Pages has a fallback.
function spaFallback() {
  return {
    name: 'spa-github-pages-fallback',
    closeBundle() {
      const index = resolve('dist/index.html')
      if (existsSync(index)) copyFileSync(index, resolve('dist/404.html'))
    },
  }
}

// Default base matches a GitHub Pages project site at
// https://alexm415.github.io/JennyMorales/  (nothing is deployed yet).
// Override with VITE_BASE (e.g. VITE_BASE=/ for a custom domain or local root).
export default defineConfig({
  base: process.env.VITE_BASE || '/JennyMorales/',
  plugins: [react(), htmlPerf(), spaFallback()],
  build: { assetsInlineLimit: 0 },
})
