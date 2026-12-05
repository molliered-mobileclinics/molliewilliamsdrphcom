// Builds /sitemap.xml from the pages in src/pages, so new pages are listed automatically.
const site = 'https://molliewilliamsdrph.com';

const priorities: Record<string, string> = {
  '/': '1.0',
  '/assess/': '0.9',
  '/about/': '0.8',
  '/coaching/': '0.8',
  '/skills/': '0.7',
};

export function GET() {
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((name) => name !== '404' && !name.includes('['))
    .map((name) => (name === 'index' ? '/' : `/${name.replace(/\/index$/, '')}/`))
    .sort();

  const urls = pages
    .map((path) => {
      const priority = priorities[path] ?? '0.5';
      return `  <url>\n    <loc>${site}${path}</loc>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
