# Bioenergy assistant

The public chat calls `POST /api/assistant`. The browser never receives `GEMINI_API_KEY`.

## Model

The route reads `GEMINI_MODEL` and trims it. A missing or empty value uses `gemini-3.5-flash-lite`. `gemini-2.5-flash-lite` returns HTTP 404 for new API projects. Set `GEMINI_MODEL` only to replace the default. The route does not switch models after a failure, enable billing, or turn on Google Search grounding.

Replies use `responseMimeType: application/json` and a fixed schema: `text` plus up to three allowlisted actions. That schema is compatible with `gemini-3.5-flash-lite`.

## Request

The body is `{ locale, message, history }`. `locale` is `es` or `en`. `message` is limited to 1000 characters. History is limited to the latest six turns, 800 characters each, and 6000 characters combined with the new message. The whole JSON body must stay under 12000 characters.

The response is `{ text, actions }`. Actions are allowlisted: `VIEW_PROJECTS`, `VIEW_PROJECT` with a catalog slug, `ABOUT_US`, `VIEW_SOLUTIONS`, `CONTACT`, `WHATSAPP`, and `START_EVALUATION`. Any other id, URL, HTML, or JavaScript is discarded before it reaches the page.

## Knowledge

The server prompt is built from the published company copy and the existing project catalog. The approved corporate email is info@bioenergysol.com. Project evaluation answers are emailed to that address through Resend and are not sent to Gemini.

## Evaluation delivery

`POST /api/evaluation` sends one confirmed evaluation. The browser never receives `RESEND_API_KEY`, `EVALUATION_RECIPIENT_EMAIL`, or `EVALUATION_FROM_EMAIL`. The recipient and sender come only from those variables. A missing or invalid value returns HTTP 503 before Resend is called.

The sender display name is `Bioenergy | Evaluaciones web`. The subject is `Nueva solicitud de evaluación solar — Bioenergy`. The message is Spanish for every visitor language and includes a plain-text alternative. WhatsApp requests include a `wa.me` link built from the validated phone number. Email requests set Reply-To to the validated address. User content is escaped. The template does not add a tracking pixel.

Limits are separate from the assistant counters. Empty `EVALUATION_VISITOR_HOURLY_LIMIT` and `EVALUATION_GLOBAL_DAILY_LIMIT` mean 3 submissions per visitor each hour and 50 for the whole site each day. Redis keys use the prefix `bioenergy:evaluation` in production and `bioenergy:evaluation:development` locally. They store a pseudonymous visitor identifier and whether a submission key is pending or sent. They do not store answers, addresses, or contact details. The same `ASSISTANT_RATE_LIMIT_SECRET` pseudonymizes the platform address. Production fails closed when Redis, that secret, or the platform address is missing.

The page sends an idempotency key and reuses it when the visitor retries. A completed key does not send a second email. A hidden honeypot field must stay empty.

## Limits

Each visitor may send 5 AI requests per minute and 30 per day, and only one request may be in progress. The published site also has site-wide caps. Empty `ASSISTANT_GLOBAL_MINUTE_LIMIT` and `ASSISTANT_GLOBAL_DAILY_LIMIT` mean 60 per minute and 1000 per day. A non-numeric or out-of-range value makes the route return HTTP 503 instead of calling Gemini.

When the Upstash credentials and `ASSISTANT_RATE_LIMIT_SECRET` are present, development uses the same distributed limiter under the `bioenergy:assistant:development` prefix. That keeps local checks off the production counters. A local visitor is pseudonymized without reading client IP headers. Memory counters are used only when those settings are absent. Production never falls back to memory: a missing setting, a missing platform address, or a Redis error returns HTTP 503 before Gemini is called.

Production uses Upstash Redis and `@upstash/ratelimit`. Counters are atomic, shared across serverless instances, and stored under expiring keys. The visitor key is an HMAC of the platform address in `x-vercel-forwarded-for`, using `ASSISTANT_RATE_LIMIT_SECRET`. Client-supplied forwarded IP headers are ignored. Redis does not store the raw address or the message text. Analytics and telemetry are disabled. If Redis, the secret, or the platform address is missing, or if Redis returns an error, the route returns HTTP 503 and does not call Gemini.

Requests time out after 12 seconds. Output is capped at 450 tokens. The client does not retry automatically and does not call another model.

Browser requests must come from `https://www.bioenergysol.com`, `https://bioenergysol.com`, or the current Vercel host. Local development also allows `localhost` and `127.0.0.1`.

## Production on Vercel

Set these server environment variables for Production, and for Preview if those deployments are reachable:

- `GEMINI_API_KEY`
- `GEMINI_MODEL=gemini-3.5-flash-lite`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `ASSISTANT_RATE_LIMIT_SECRET` (a new long random string; do not reuse a value from chat or git)
- `ASSISTANT_GLOBAL_MINUTE_LIMIT` and `ASSISTANT_GLOBAL_DAILY_LIMIT` only when the defaults should change
- `RESEND_API_KEY`
- `EVALUATION_RECIPIENT_EMAIL=info@bioenergysol.com`
- `EVALUATION_FROM_EMAIL=evaluaciones@notificaciones.bioenergysol.com`
- `EVALUATION_VISITOR_HOURLY_LIMIT` and `EVALUATION_GLOBAL_DAILY_LIMIT` only when the defaults of 3 per visitor each hour and 50 per day should change

Create the Upstash Redis database on its free tier. Do not enable Gemini billing or a paid model. Do not put the values in git. `.env.local` is ignored by the `.env*` rule; `.env.example` is the only env file that stays in the repository.

Also set:

- `SITE_URL=https://www.bioenergysol.com`
- `SITE_INDEXABLE=false` until that domain is the live production host. Preview deployments are not indexed even if this value is true. Change it to `true` and redeploy only after the domain is connected.
