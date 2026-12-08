import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { camp } from './src/content/camp.config.ts'
import { computeEphemeris } from './src/content/ephemeris.ts'
import { renderHead, renderBody, renderDayCampHead, renderDayCampBody, renderNotFoundHead, renderNotFoundBody, renderLlmsTxt } from './src/content/render.ts'

/**
 * Static generation from src/content/camp.config.ts:
 *  - fills index.html with the full page (readable with JS off), day-camp/index.html with the Day Camp page
 *    and 404.html with the not-found page,
 *  - writes llms.txt (a plain-text summary for AI assistants),
 *  - exposes `virtual:sky-ephemeris` (Moon/planet positions + nightly darkness)
 *    computed at build time, so browsers never download astronomy-engine.
 * Editing the config restarts the dev server automatically (Vite watches config deps).
 */
function campContent(): Plugin {
  const ephemeris = computeEphemeris(camp)
  const VIRTUAL = 'virtual:sky-ephemeris'
  const RESOLVED = '\0' + VIRTUAL
  return {
    name: 'asc-content',
    resolveId: (id) => (id === VIRTUAL ? RESOLVED : null),
    load: (id) => (id === RESOLVED ? `export const ephemeris = ${JSON.stringify(ephemeris)}` : null),
    // llms.txt is written from the config at build time, so its dates and contact never drift from the pages.
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: renderLlmsTxt(camp) })
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (html.includes('<!--asc:daycamp-head-->') && html.includes('<!--asc:daycamp-body-->'))
          return html.replace('<!--asc:daycamp-head-->', renderDayCampHead(camp)).replace('<!--asc:daycamp-body-->', renderDayCampBody(camp))
        if (html.includes('<!--asc:404-head-->') && html.includes('<!--asc:404-body-->'))
          return html.replace('<!--asc:404-head-->', renderNotFoundHead(camp)).replace('<!--asc:404-body-->', renderNotFoundBody(camp))
        if (!html.includes('<!--asc:head-->') || !html.includes('<!--asc:body-->'))
          throw new Error(`${ctx.path} is missing the <!--asc:head--> / <!--asc:body--> markers`)
        return html.replace('<!--asc:head-->', renderHead(camp)).replace('<!--asc:body-->', renderBody(camp))
      },
    },
  }
}

export default defineConfig({
  plugins: [campContent()],
  build: {
    target: 'es2022',
    // Three pages: the camp site, the Day Camp page (served at /day-camp/) and 404.html, which the
    // host serves for unknown paths.
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('index.html', import.meta.url)),
        dayCamp: fileURLToPath(new URL('day-camp/index.html', import.meta.url)),
        notFound: fileURLToPath(new URL('404.html', import.meta.url)),
      },
    },
    assetsInlineLimit: 0,
    cssMinify: true,
    // The only large chunk is the lazily loaded sky (three/webgpu, ~230 KB gzip), fetched after first
    // paint and counted against the 3D budget, not the 300 KB pre-3D budget. Anything else over this
    // limit should still warn.
    chunkSizeWarningLimit: 900,
  },
})
