import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  buildJsonLd,
  buildSitemapXml,
  canonicalUrlOf,
  DEFAULT_ROBOTS,
  SEO_ROUTES,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  type RouteSeo,
} from './src/data/seo.ts'

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function renderSeoHead(route: RouteSeo): string {
  const canonical = canonicalUrlOf(route)
  const ogImg = `${SITE_URL}${route.ogImage}`
  const robots = route.robots ?? DEFAULT_ROBOTS
  const isAdmin = route.path.startsWith('/admin')

  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    ...(route.keywords.length > 0 ? [`<meta name="keywords" content="${esc(route.keywords.join(', '))}" />`] : []),
    `<meta name="robots" content="${esc(robots)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:locale" content="${esc(SITE_LOCALE)}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(ogImg)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(route.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImg)}" />`,
    `<meta name="twitter:image:alt" content="${esc(route.ogImageAlt)}" />`,
  ]

  if (!isAdmin) {
    const jsonLd = JSON.stringify(buildJsonLd(route)).replace(/</g, '\\u003c')
    tags.push(`<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`)
  }

  return `<!-- SEO_HEAD_START -->\n    ${tags.join('\n    ')}\n    <!-- SEO_HEAD_END -->`
}

function renderNoscript(route: RouteSeo): string {
  if (route.path.startsWith('/admin')) {
    return '<!-- SEO_NOSCRIPT_START --><!-- SEO_NOSCRIPT_END -->'
  }
  const heading = route.noscriptHeading ?? route.title
  const summary = route.noscriptSummary ?? route.description
  const navLinks = SEO_ROUTES.filter((r) => r.inSitemap)
    .map((r) => `<li><a href="${esc(canonicalUrlOf(r))}">${esc(r.breadcrumbs?.at(-1)?.name ?? SITE_NAME)}</a></li>`)
    .join('')

  return [
    '<!-- SEO_NOSCRIPT_START -->',
    '    <noscript>',
    '      <main style="max-width:760px;margin:40px auto;padding:24px;font-family:system-ui,sans-serif;color:#111;background:#fff;">',
    `        <h1>${esc(heading)}</h1>`,
    `        <p>${esc(summary)}</p>`,
    `        <nav aria-label="Site navigation"><ul>${navLinks}</ul></nav>`,
    '      </main>',
    '    </noscript>',
    '    <!-- SEO_NOSCRIPT_END -->',
  ].join('\n')
}

/**
 * Generates route-specific HTML files in dist/__seo/*.html (rewritten via vercel.json)
 * and stamps dist/sitemap.xml so crawlers and social link previews receive exact per-page
 * title, description, canonical URL, Open Graph image, and JSON-LD without executing JS.
 */
function seoPrerenderPlugin(): Plugin {
  return {
    name: 'techtitude-seo-prerender',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(process.cwd(), 'dist')
      const indexPath = resolve(distDir, 'index.html')
      const template = readFileSync(indexPath, 'utf8')
      const seoDir = resolve(distDir, '__seo')
      mkdirSync(seoDir, { recursive: true })

      for (const route of SEO_ROUTES) {
        const html = template
          .replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, renderSeoHead(route))
          .replace(/<!-- SEO_NOSCRIPT_START -->[\s\S]*?<!-- SEO_NOSCRIPT_END -->/, renderNoscript(route))

        const outPath = route.prerenderFile ? resolve(seoDir, route.prerenderFile) : indexPath
        writeFileSync(outPath, html, 'utf8')
      }

      const today = new Date().toISOString().slice(0, 10)
      writeFileSync(resolve(distDir, 'sitemap.xml'), buildSitemapXml(today), 'utf8')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPrerenderPlugin()],
  server: {
    // Forward /api/* to the local Express server (npm run dev starts both).
    proxy: {
      '/api': 'http://localhost:4000',
      '/uploads': 'http://localhost:4000',
    },
  },
  build: {
    chunkSizeWarningLimit: 1500,
  },
})
