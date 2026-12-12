/**
 * Runs after `vite build`. GitHub Pages only serves files, so for each route
 * this writes dist/<route>/index.html with that page's own <title>,
 * description, canonical URL, Open Graph tags, JSON-LD structured data and a
 * short text summary inside #root (React replaces it as soon as it loads).
 * Crawlers and link previews (WhatsApp, Facebook, LinkedIn) that don't run
 * JavaScript therefore still see the right content.
 *
 * Also writes 404.html (unknown URLs, noindex), sitemap.xml and robots.txt.
 * All copy comes from src/data/seo.js.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { OG_IMAGE, SITE, canonical, fullTitle, notFound, pages, structuredData } from '../src/data/seo.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const nav = [
  ['/', 'Home'],
  ['/projects/neerora-township', 'Neerora Township'],
  ['/location', 'Location'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
  ['/testimonials', 'Client Testimonials'],
  ['/contact', 'Contact'],
]

function shell({ h1, summary }) {
  const links = nav.map(([p, label]) => `<a href="${p === '/' ? '/' : `${p}/`}" style="color:#0b2c66">${esc(label)}</a>`).join(' · ')
  return `<div style="min-height:100svh;background:#fff;color:#152238;font-family:Manrope,system-ui,sans-serif;padding:120px 24px 48px;max-width:760px;margin:0 auto;line-height:1.6">
      <h1 style="font-family:'Playfair Display',Georgia,serif;color:#0b2c66;font-size:2rem;line-height:1.2;margin:0 0 16px">${esc(h1)}</h1>
      ${summary.map((p) => `<p style="margin:0 0 12px">${esc(p)}</p>`).join('\n      ')}
      <nav aria-label="Site" style="margin-top:24px;font-weight:600">${links}</nav>
    </div>`
}

function render({ title, description, url, h1, summary, jsonLd, noindex }) {
  let html = template
  const set = (re, value) => {
    if (!re.test(html)) throw new Error(`build-seo: tag not found in index.html: ${re}`)
    html = html.replace(re, value)
  }
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  set(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
  set(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`)
  set(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`)
  set(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${OG_IMAGE}" />`)

  const extra = [
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ]
  if (noindex) {
    set(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
    set(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
    extra.push('<meta name="robots" content="noindex" />')
  } else {
    set(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    set(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  }
  if (jsonLd) extra.push(`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`)
  set(/<\/head>/, `    ${extra.join('\n    ')}\n  </head>`)
  set(/<div id="root"><\/div>/, `<div id="root">${shell({ h1, summary })}</div>`)
  return html
}

const out = async (rel, content) => {
  const file = join(dist, rel)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

for (const [path, p] of Object.entries(pages)) {
  const html = render({
    title: fullTitle(path, p.title),
    description: p.description,
    url: canonical(path),
    h1: p.h1,
    summary: p.summary,
    jsonLd: structuredData(path),
  })
  await out(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, html)
}

await out(
  '404.html',
  render({
    title: `${notFound.title} | Neerora Township`,
    description: notFound.description,
    h1: notFound.title,
    summary: [notFound.description],
    noindex: true,
  }),
)

const today = new Date().toISOString().slice(0, 10)
await out(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(pages)
  .map(([path, p]) => `  <url><loc>${canonical(path)}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>
`,
)

await out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log(`build-seo: wrote ${Object.keys(pages).length} pages, 404.html, sitemap.xml, robots.txt`)
