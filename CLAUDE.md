# molliewilliamsdrph.com

Personal site of Mollie Williams, MPH, DrPH: tools and writing for public health professionals on AI. The main goals are to be found in search (SEO) and to be read, understood, and cited by AI assistants (AEO/GEO).

## Stack and workflow

- Astro 5, static output (`output: 'static'`). No client-side framework. Page content must be in the built HTML, never rendered only by JavaScript.
- Hosted on Cloudflare Workers as static assets (`wrangler.jsonc`, Worker `molliewilliamsdrphcom`). DNS is on Cloudflare; GoDaddy is only the registrar.
- Every push to `main` deploys to production. Every pull request gets a Cloudflare preview build; check it passes before merging.
- Work on a branch and open a pull request. Do not push straight to `main`.
- Commands: `npm ci`, `npm run dev`, `npm run build` (writes `dist/`), `npx wrangler deploy --dry-run` to check the Cloudflare config.
- Before opening a PR, run `npm run build` and confirm it completes with no errors.

## Where things live

- `src/layouts/BaseLayout.astro`: every page's `<head>`: title, description, canonical, Open Graph/Twitter tags, and Person + WebSite JSON-LD. Pages pass `title`, `description`, optional `image` and `noindex`.
- `src/pages/*.astro`: one file per page. `src/data/assessment.ts`: assessment roles and tasks.
- `src/pages/sitemap.xml.ts`: builds `/sitemap.xml` from `src/pages` automatically. Add a priority for important new pages.
- `public/robots.txt`, `public/llms.txt`: crawler rules and the plain-language site summary for AI tools.
- `src/components/Header.astro`, `Footer.astro`: navigation. New top-level pages go in both.
- `src/styles/global.css`: design tokens and shared styles.

## SEO / AEO rules

- Every page has a unique `title` (under ~60 characters) and `description` (under ~155 characters) that say plainly what the page offers.
- One `<h1>` per page. Headings in order. Descriptive link text, not "click here". Every image has meaningful `alt` text.
- Lead each page with a direct, quotable answer to the question it serves, then the detail. Use short paragraphs, lists, and question-style headings where they fit, so AI assistants can lift accurate passages.
- Keep facts about Mollie consistent across pages, `llms.txt`, and the JSON-LD: Vice President, Evidence and Insights and head of the Policy Center at Mission Mobile Medical; MPH, University of Michigan; DrPH, Health Policy and Management, UNC Chapel Hill; co-author of Health Program Planning and Evaluation; former Harvard Medical School lecturer.
- When adding or changing a page: update `llms.txt`, add any page-specific structured data (for example FAQPage, Service, or Course) in that page, and confirm the page appears in `/sitemap.xml` after building.
- Do not block crawlers in `robots.txt`. Cloudflare's AI crawler settings for this domain are set to Allow; leave them that way.
- Keep the site fast: no large client-side libraries, compress new images (WebP), and set width and height on images.
- Do not invent statistics, credentials, testimonials, or quotes. If a claim needs a source, link the source.

## Voice

Plain, practical, calm. Written for practitioners, not technologists. Address the reader as "you". Sentence case for headings and buttons. No emoji, no exclamation marks, no hype. Be honest about limits (the assessment gives heuristic estimates, not employment predictions).

## Don't

- Don't reintroduce Lovable, Netlify, or a client-rendered app.
- Don't commit secrets, API keys, or `.env` files.
- Don't remove the privacy promise: the assessment and skill builder run entirely in the browser and store nothing.
