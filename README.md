# Mollie Williams, DrPH — AI in Public Health

An Astro recreation of [molliewilliamsdrph.com](https://molliewilliamsdrph.com), including the editorial home and about pages, the public-health AI impact assessment, and a personalized skill-plan builder.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

Astro writes the static site to `dist/`.

## Cloudflare

The site is served by Cloudflare Workers as static files (see `wrangler.jsonc`). In Cloudflare, go to Workers & Pages, create an application, import this repository, and use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` rebuilds and publishes the site. Add molliewilliamsdrph.com under the Worker's Settings, then Domains & Routes, once the domain's DNS is on Cloudflare.

## Search and AI visibility

- `public/robots.txt` allows all crawlers and points to the sitemap.
- `src/pages/sitemap.xml.ts` builds `/sitemap.xml` from the pages in `src/pages`.
- `public/llms.txt` summarizes the site for AI tools. Update it when pages change.
- `src/layouts/BaseLayout.astro` adds canonical links, social preview tags, and Person/WebSite structured data to every page.

## Privacy

The assessment and skill builder run entirely in the visitor's browser. No answers are submitted or stored on a server.
