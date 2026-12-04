# jeffstrickler.com

Personal site for Jeff Strickler: realtor, civic leader, and lifelong tinkerer in
Walla Walla, WA. _Made in Cascadia._

A **static** Next.js 16 site. `next build` writes plain HTML to `./out`, and
Render serves it as a free static site. There is no server, database, or CMS.

> Until December 2026 this was Next.js + Payload CMS on Postgres, costing about
> $17.75/month on Render for a site whose content had never been edited after
> the initial seed. The content now lives in this repo.

## Editing content

Everything is in [`src/content/`](./src/content). Edit, commit, and push to
`main`; Render rebuilds and deploys in a minute or two.

| File | Drives |
| --- | --- |
| `site.ts` | Title, tagline, phone, email, social links, nav and footer links |
| `pages.ts` | Home, Work, Community, Thoughts and Connect page text and images |
| `posts/*.md` | Blog posts at `/thoughts/<file-name>/`. Format: [`posts/README.md`](./src/content/posts/README.md) |
| `projects/*.md` | Projects at `/projects/<file-name>/`, same format |

- Text marked _Markdown_ in `pages.ts` takes Markdown: a blank line between
  paragraphs, `- item` for bullets, `[text](https://link)` for links.
- Images go in `public/media/` and are referenced as `/media/<file>`.
- A post with `draft: true` in its front matter is left off the site.

## Contact form

A static site cannot send email, so the Connect form posts to **emily-api**
(`POST /contact/jeffstrickler`, see `emily/contact_form.ts` in the emily repo).
emily-api emails `contact@jeffstrickler.com` with Reply-To set to the visitor,
and keeps a copy as a CRM lead with source `jeffstrickler.com`.

The endpoint URL is set at build time by `NEXT_PUBLIC_CONTACT_URL`. It defaults
to `https://emily-api-plzp.onrender.com/contact/jeffstrickler`. emily-api only
accepts the form from `https://jeffstrickler.com`, `https://www.jeffstrickler.com`
and `http://localhost:3000`.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm run preview    # serve ./out locally
```

## Deploying

[`render.yaml`](./render.yaml) declares one static site, `jeffstrickler-site`:
`npm ci && npm run build`, publishing `out/`. Custom domains are attached in
the Render dashboard, not in the Blueprint.
