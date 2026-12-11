# Bioenergy

Public website for Bioenergy, a Costa Rican solar company. Spanish is the default language. English is available at `/en`.

The site is prepared for `https://www.bioenergysol.com`. Indexing stays off until that domain is connected. The temporary deployment is `https://bioenergy-web.vercel.app`. The current public site at `www.bioenergysol.com` is still the Wix site.

## Stack

- Next.js 16 App Router and TypeScript
- React 19
- next-intl, locales `es` and `en`, prefix only on English
- Tailwind CSS 4
- GSAP and Lenis for the approved motion
- Google Gemini 3.5 Flash-Lite for the public assistant
- Upstash Redis for distributed rate limits
- Resend for project-evaluation email

## Repository structure

- `src/app/[locale]` — public pages
- `src/components` — layout, catalog, carousel, assistant, and motion
- `src/data` — company facts, projects, and the official canton list
- `src/messages` — Spanish and English copy
- `src/server/assistant` — Gemini request handling and chat limits
- `src/server/evaluation` — evaluation validation and email delivery
- `src/server/http` — shared origin checks
- `public` — images, logos, and videos
- `.env.example` — variable names only

## Local development

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
```

The local site is `http://127.0.0.1:3000`. Do not start a second dev server while one is already running. Copy `.env.example` to `.env.local` and fill the values locally. `.env.local` is ignored by Git.

## Environment variables

Set these in Vercel for Production and Preview. Never put the values in the repository or the browser.

| Name | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Server-only Gemini credential |
| `GEMINI_MODEL` | Defaults to `gemini-3.5-flash-lite` |
| `UPSTASH_REDIS_REST_URL` | Redis endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Redis credential |
| `ASSISTANT_RATE_LIMIT_SECRET` | Pseudonymizes the platform visitor address |
| `ASSISTANT_GLOBAL_MINUTE_LIMIT` | Empty means 60 assistant requests per minute |
| `ASSISTANT_GLOBAL_DAILY_LIMIT` | Empty means 1000 assistant requests per day |
| `RESEND_API_KEY` | Server-only Resend credential |
| `EVALUATION_RECIPIENT_EMAIL` | `info@bioenergysol.com` |
| `EVALUATION_FROM_EMAIL` | `evaluaciones@notificaciones.bioenergysol.com` |
| `EVALUATION_VISITOR_HOURLY_LIMIT` | Empty means 3 evaluations per visitor each hour |
| `EVALUATION_GLOBAL_DAILY_LIMIT` | Empty means 50 evaluations per day |
| `SITE_URL` | `https://www.bioenergysol.com` |
| `SITE_INDEXABLE` | Keep `false` until launch |

An invalid limit value disables that service instead of failing open. Production refuses assistant and evaluation requests when Redis, the rate-limit secret, or the platform address is missing.

## Deployment

The app deploys on Vercel from the Git repository. `pnpm build` is the production build. Preview deployments are forced out of search results even if `SITE_INDEXABLE` is true.

Vercel CLI was not installed in the local environment used for the launch audit, and this folder has no `.vercel` project link. Install and link it only when someone is ready to manage the Vercel project from this machine:

```bash
pnpm dlx vercel login
pnpm dlx vercel link
```

Do not run `vercel domains` or change DNS from this repository until the launch window.

## Gemini

The assistant route is `POST /api/assistant`. It accepts a short conversation and returns text plus approved navigation actions. The default model is `gemini-3.5-flash-lite`. The server does not switch models, enable billing, or turn on paid Google tools.

Evaluation answers, project addresses, and personal contact details are not sent to Gemini. The assistant knowledge base tells the model not to ask for them.

## Upstash

Chat limits and evaluation limits use separate Redis key prefixes. Production keys start with `bioenergy:assistant` and `bioenergy:evaluation`. Local Redis, when configured, uses a `:development` suffix. The stored visitor identifier is an HMAC of the platform address. Message text, addresses, and contact details are not stored.

## Resend

Confirmed evaluations are emailed in Spanish to `EVALUATION_RECIPIENT_EMAIL` from `EVALUATION_FROM_EMAIL`. The browser cannot choose either address. WhatsApp submissions include a `wa.me` link. Email submissions set Reply-To. The same submission key is reused on retry, and Resend receives that key as an idempotency key. Keep open and click tracking off for `notificaciones.bioenergysol.com`.

## Privacy

The privacy notice is published at `/privacy` and `/en/privacy`. Evaluation requires an explicit contact consent. The exact address is requested so the team can assess solar radiation and generation potential. Evaluation counters store a pseudonym and temporary submission state only. The notice does not set a retention period.

## Project catalog

Projects live in `src/data/bioenergy.ts`. Photographs and video paths live in `src/data/project-media.ts`. Spanish and English descriptions live in `src/i18n/project-copy.ts`. Adding a project requires an entry in all three, plus the media files in `public`. There is no administration panel.

## Domain connection

Do this only during the launch window. Do not change the records before the new site is accepted.

1. In Vercel, open the project and add `www.bioenergysol.com` and `bioenergysol.com`.
2. Vercel will show the records to add. Point only the web records it requests. Leave Google Workspace mail records and the verified Resend records for `notificaciones.bioenergysol.com` unchanged.
3. Keep Wix connected until the Vercel domains show as valid, then move the web DNS. Do not disconnect the domain from the registrar.
4. The app permanently redirects `https://bioenergysol.com` to `https://www.bioenergysol.com` and keeps the path. `www` is the canonical host. The Vercel alias `https://bioenergy-web.vercel.app` keeps working for review.
5. Confirm `SITE_URL=https://www.bioenergysol.com`.
6. Confirm a page on `www` serves the Next.js site, then set `SITE_INDEXABLE=true` and redeploy.

## Legacy Wix URLs

These URLs were present in the public Wix sitemaps and blog feed on 10 December 2026:

| Current URL | New route |
| --- | --- |
| `https://www.bioenergysol.com/` | `/` |
| `https://www.bioenergysol.com/servicios` | `/` |
| `https://www.bioenergysol.com/en/servicios` | `/en` |
| `https://www.bioenergysol.com/blog` | No equivalent page. It is not redirected. |
| `https://www.bioenergysol.com/blog/categories/hibridos-off` | No equivalent page. It is not redirected. |
| `https://www.bioenergysol.com/post/tu-título-en-qué-eres-un-experto` | No equivalent article. It is not redirected. |

Unknown addresses return the bilingual 404. They are not sent to the homepage.

## SEO activation

While `SITE_INDEXABLE` is not `true`, robots.txt disallows all crawling, pages send `noindex`, and the sitemap is empty. Preview deployments stay unindexed.

After the domain serves this site:

1. Set `SITE_INDEXABLE=true`.
2. Redeploy.
3. Confirm `https://www.bioenergysol.com/robots.txt` allows `/` and points at the sitemap.
4. Confirm `https://www.bioenergysol.com/sitemap.xml` lists the Spanish and English URLs.
5. Submit the sitemap in Google Search Console for the `www` property.

Canonicals and hreflang already point at `www.bioenergysol.com` when `SITE_URL` is that origin.

## Rollback

Redeploy the previous Vercel deployment from the Vercel dashboard. If the domain was moved, point the web records back to Wix using the records Wix provides. Do not delete the Resend or Google Workspace records while rolling back.

## Known limitations

- `/admin` is an unpublished placeholder and is excluded from indexing. It is not an administration panel.
- The assistant uses Gemini's unpaid tier. Google's terms for that tier are described in the privacy notice.
- Project videos are the approved files. They load when a visitor starts playback, not with the first page.
- The one published Wix article has no page on this site.
- A strict Content-Security-Policy is not set. Next.js, GSAP, and the approved inline styles need a policy that has been tested without blocking the site. The response headers that are set are `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and `Permissions-Policy`. Vercel adds HSTS on the deployed site.

## Recurring services

- Vercel hosting for the Next.js app
- Upstash Redis for the rate limits
- Google Gemini API for the assistant, on the unpaid tier unless a later decision changes that
- Resend for evaluation email, with the verified domain `notificaciones.bioenergysol.com`
- The existing domain, Google Workspace mail, and Resend DNS stay at their current provider

## Launch checklist

- [ ] Review the Vercel deployment on `https://bioenergy-web.vercel.app`.
- [ ] Confirm Production has every variable in the table above and no value was committed.
- [ ] Confirm Resend open and click tracking is off.
- [ ] Send one manual evaluation only if a live mailbox check is still required.
- [ ] Add `www.bioenergysol.com` and `bioenergysol.com` in Vercel.
- [ ] Change only the web DNS records. Leave mail and Resend DNS in place.
- [ ] Confirm `https://bioenergysol.com` redirects to `https://www.bioenergysol.com`.
- [ ] Confirm `https://www.bioenergysol.com/servicios` redirects to the homepage.
- [ ] Confirm Spanish, English, the assistant, and one project page on the new domain.
- [ ] Set `SITE_INDEXABLE=true` and redeploy.
- [ ] Submit the sitemap.
