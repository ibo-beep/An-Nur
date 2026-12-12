// Sitemap für Suchmaschinen: alle Seiten in allen drei Sprachen,
// jeweils mit Verweis auf die anderen Sprachfassungen (hreflang).
import { duaIndex } from '../../app/utils/duaIndex'

const SITE = 'https://www.annur-duas.com'
const LOCALES = [
  { code: 'de', prefix: '' },
  { code: 'ar', prefix: '/ar' },
  { code: 'en', prefix: '/en' }
]

export default defineEventHandler((event) => {
  const pages = [
    { path: '/', priority: '1.0' },
    { path: '/laylatulqadr', priority: '0.8' },
    { path: '/rajab', priority: '0.8' },
    { path: '/calendar', priority: '0.6' },
    ...duaIndex.map(d => ({ path: `/${encodeURIComponent(d.id)}`, priority: '0.9' }))
  ]

  const href = (prefix: string, path: string) => `${SITE}${prefix}${path === '/' && prefix ? '' : path}`

  const urls = pages.flatMap(p => LOCALES.map((l) => {
    const alternates = LOCALES
      .map(a => `    <xhtml:link rel="alternate" hreflang="${a.code}" href="${href(a.prefix, p.path)}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${href('', p.path)}"/>`)
      .join('\n')
    return `  <url>\n    <loc>${href(l.prefix, p.path)}</loc>\n${alternates}\n    <priority>${p.priority}</priority>\n  </url>`
  })).join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
})
