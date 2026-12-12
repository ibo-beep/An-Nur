// Sitemap für Suchmaschinen: alle Duas, Ziyarat und Suren plus die festen Seiten.
import { duaIndex } from '../../app/utils/duaIndex'

const SITE = 'https://www.annur-duas.com'

export default defineEventHandler((event) => {
  const pages = [
    { path: '/', priority: '1.0' },
    { path: '/laylatulqadr', priority: '0.8' },
    { path: '/rajab', priority: '0.8' },
    { path: '/calendar', priority: '0.6' },
    ...duaIndex.map(d => ({ path: `/${encodeURIComponent(d.id)}`, priority: '0.9' }))
  ]

  const urls = pages
    .map(p => `  <url>\n    <loc>${SITE}${p.path}</loc>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
