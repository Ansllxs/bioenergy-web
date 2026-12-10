# Bioenergy assistant

The public chat calls `POST /api/assistant`. The browser never receives `GEMINI_API_KEY`.

## Model

The route reads `GEMINI_MODEL` and trims it. A missing or empty value uses `gemini-3.5-flash-lite`. `gemini-2.5-flash-lite` returns HTTP 404 for new API projects. Set `GEMINI_MODEL` only to replace the default. The route does not switch models after a failure, enable billing, or turn on Google Search grounding.

Replies use `responseMimeType: application/json` and a fixed schema: `text` plus up to three allowlisted actions. That schema is compatible with `gemini-3.5-flash-lite`.

## Request

The body is `{ locale, message, history }`. `locale` is `es` or `en`. `message` is limited to 1000 characters. History is limited to the latest six turns, 800 characters each, and 6000 characters combined with the new message. The whole JSON body must stay under 12000 characters.

The response is `{ text, actions }`. Actions are allowlisted: `VIEW_PROJECTS`, `VIEW_PROJECT` with a catalog slug, `ABOUT_US`, `VIEW_SOLUTIONS`, `CONTACT`, `WHATSAPP`, and `START_EVALUATION`. Any other id, URL, HTML, or JavaScript is discarded before it reaches the page.

## Knowledge

The server prompt is built from the published company copy and the existing project catalog. The corporate email is omitted because it is not confirmed. Project evaluation answers and personal contact details are not sent to Gemini.

## Limits

Each server instance allows 8 requests per minute per client address. The counter is stored in process memory. That is enough for local development. It is not reliable in production: serverless instances do not share the counter, and a restart clears it. Production needs a shared limiter, such as the hosting provider's firewall or a shared store, before the route is exposed to public traffic.

Requests time out after 12 seconds. Output is capped at 450 tokens. HTTP 429 from Gemini, a missing model, or a timeout returns a localized fallback. The client does not retry automatically and does not call another model.
