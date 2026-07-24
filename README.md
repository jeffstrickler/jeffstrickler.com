# jeffstrickler.com

Personal site for Jeff Strickler — realtor, civic leader, and lifelong tinkerer in
Walla Walla, WA. Built with **Next.js 16** (App Router) and **Payload CMS 3** on
**PostgreSQL**. A rebuild of the original Squarespace site. _Made in Cascadia._

## Stack

- **Next.js 16** — App Router, React 19, Turbopack
- **Payload CMS 3** — admin at `/admin`, mounted in the same Next.js app
- **PostgreSQL** — via `@payloadcms/db-postgres`
- **Poppins** — typeface, self-hosted via `next/font`

## Content model

Editable in the Payload admin at `/admin`.

**Globals** (single documents):

| Global          | Drives            |
| --------------- | ----------------- |
| `Site Settings` | Nav, footer links, phone/email, social URLs, tagline |
| `Home Page`     | Greeting, intro, header photos |
| `Community Page`| Involvement groups + roles |
| `Work Page`     | Work history entries + hero image |
| `Thoughts Page` | Blog landing heading, subtitle + hero image |
| `Contact Page`  | Connect headline + form copy |

**Collections:**

| Collection            | Purpose                                   |
| --------------------- | ----------------------------------------- |
| `Thoughts` (posts)    | Blog — `/thoughts`, `/thoughts/[slug]`    |
| `Projects`            | `/projects`, `/projects/[slug]`           |
| `Media`               | Image uploads                             |
| `Contact Submissions` | Messages from the Connect form            |
| `Users`               | Admin logins                              |

## Local development

Prerequisites: Node ≥ 20.9 and Docker (for Postgres).

```bash
# 1. Start Postgres (host port 5433 -> container 5432)
docker compose up -d

# 2. Configure environment
cp .env.example .env
# then set PAYLOAD_SECRET — generate one with:
#   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# DATABASE_URL default already matches docker-compose:
#   postgres://payload:payload@localhost:5433/jeffstrickler

# 3. Install deps
npm install

# 4. Seed the database (creates admin user + all page content)
npm run seed

# 5. Run the dev server
npm run dev
```

> The dev server defaults to port 3000. This machine already had 3000/3001 in
> use, so it was run with `PORT=3002 npm run dev`. Use any free port.

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin
- Seeded admin login: `admin@jeffstrickler.com` / `ChangeMe123!` — **change this after first login.**
  Override with `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars before seeding.

### Useful scripts

| Command                             | Purpose                                    |
| ----------------------------------- | ------------------------------------------ |
| `npm run dev`                       | Dev server                                 |
| `npm run build` / `npm start`       | Production build / serve                   |
| `npm run seed`                      | Populate DB with initial content (one-time)|
| `npm run seed:verify`               | Read-only content + media-file report       |
| `npm run bootstrap:prod`            | Guarded first-run setup (Render Shell only) |
| `npm run generate:types`            | Regenerate `src/payload-types.ts`          |
| `npm run payload migrate:create`    | Create a migration after schema changes    |
| `npm run payload migrate`           | Apply pending migrations                   |

## Database migrations

The Postgres adapter auto-syncs schema in development. **In production it does
not** — it applies committed migrations instead. After changing any collection
or global:

```bash
npm run payload migrate:create -- --name describe-change
git add src/migrations && git commit -m "migration: describe-change"
```

Migrations live in `src/migrations/` and run automatically on Render via the
blueprint's `preDeployCommand`.

## Deploying to Render

This repo includes [`render.yaml`](./render.yaml), a Render Blueprint that
provisions a Node web service, a managed Postgres database, and a persistent
disk for uploaded media.

1. Push this repo to GitHub.
2. In Render: **New + → Blueprint**, select the repo. Render reads `render.yaml`
   and creates `jeffstrickler-web` + `jeffstrickler-db`.
   - `DATABASE_URL` is wired from the database automatically.
   - `PAYLOAD_SECRET` is generated automatically.
   - `MEDIA_DIR=/var/data/media` points uploads at the persistent disk.
3. First deploy runs `npm run payload migrate` (creates the schema).
4. **Bootstrap once** after the first successful deploy — open the web service's
   **Shell** in Render and run:
   ```bash
   npm run bootstrap:prod
   ```
   This applies migrations, seeds the admin user and all page content, then
   verifies every media row has its file on disk.

   It must run **in the Render Shell**, not on your laptop. The seed uploads
   images through Payload, which writes them to the filesystem of whatever
   machine runs it — pointing it at the production database from your Mac
   creates rows referencing files that only exist locally, so every image on the
   live site 404s. The script refuses to run against a `localhost` database or
   without `MEDIA_DIR` set, to make that mistake hard.

   _Do not_ re-run it once you've started editing pages in `/admin` — it
   rewrites every global from `src/seed/index.ts` and would revert those edits.
5. Set **`NEXT_PUBLIC_SERVER_URL`** to the live URL (e.g.
   `https://jeffstrickler-web.onrender.com` or the custom domain) and redeploy.
6. Point the `jeffstrickler.com` DNS at Render and add the custom domain in the
   service settings.

### Notes on plans

- `preDeployCommand` and persistent disks require a **paid** instance type
  (`starter` or higher) — reflected in `render.yaml`. On the free tier, drop the
  disk and run `npm run payload migrate` manually from the Shell, and expect
  uploaded media to reset on redeploys (or switch Media to S3/R2 storage via
  `@payloadcms/storage-s3`).

## Email (contact-form notifications)

Submissions to the Connect form are saved to the **Contact Submissions**
collection _and_ emailed to the site owner via [Resend](https://resend.com).
The email is sent from an `afterChange` hook on the collection, so it fires for
any new submission (form, REST API, or admin) and sets `reply-to` to the
sender's address — you can reply directly from your inbox.

Configuration is env-driven and **optional locally**: with no `RESEND_API_KEY`,
Payload logs the email to the console instead of sending, so dev needs no setup.

| Env var              | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `RESEND_API_KEY`     | Resend API key. Unset ⇒ emails log to console.     |
| `EMAIL_FROM_ADDRESS` | Verified sender address (default `noreply@jeffstrickler.com`) |
| `EMAIL_FROM_NAME`    | Sender display name (default `Jeff Strickler`)     |
| `CONTACT_TO_EMAIL`   | Where notifications are sent (default `contact@jeffstrickler.com`) |

To enable real sending:

1. Create a [Resend](https://resend.com) account and **verify the
   `jeffstrickler.com` domain** (add the DNS records Resend gives you).
2. Create an API key and set `RESEND_API_KEY` (in `.env` locally, or in the
   Render dashboard — `render.yaml` already declares it as a secret).
3. Make sure `EMAIL_FROM_ADDRESS` uses the verified domain.

## Media storage

Uploads are written to `MEDIA_DIR` (a Render persistent disk in production,
`./media` locally). For horizontal scaling or zero-downtime deploys, swap in an
S3-compatible adapter (`@payloadcms/storage-s3`) and point it at a bucket
(AWS S3, Cloudflare R2, etc.).
