# AANTARMAN — Cloudflare Worker

A bilingual, mobile-friendly literary portfolio for Prabin Simkhada. The Worker serves the homepage and individual poem pages, exposes a public poem API, and provides a PIN-protected author editor backed by Cloudflare KV.

## Files

- `src/index.js` — Worker, responsive site, poem renderer, and API routes.
- `wrangler.toml` — Worker name and the `POEMS` KV namespace binding.

## Before deploying

1. **Rotate the credentials previously pasted into chat.** Do not reuse, commit, or paste them again.
2. Confirm that the KV namespace ID in `wrangler.toml` is the intended production namespace. Back up its values before deploying. This Worker reads/writes `poems`, and uses separate `session:` and `login:` keys; it does not delete or migrate existing keys.
3. Set a unique, long author PIN as a Cloudflare Worker secret. Do not use the old default PIN or put the PIN in source, Wrangler config, or Git.

## Local development

Install Wrangler if needed, authenticate with your own Cloudflare account, and run:

```sh
npx wrangler login
npx wrangler dev
```

For local author-editor testing, put a development-only PIN in `.dev.vars` (this file is ignored by Git):

```dotenv
AUTHOR_PIN="use-a-long-local-only-pin"
```

## Deploy

```sh
npx wrangler secret put AUTHOR_PIN
npx wrangler deploy
```

When prompted for `AUTHOR_PIN`, enter a strong, unique secret. Set the Worker custom domain/route in Cloudflare if it is not already attached. The configured KV namespace must be available to the account that deploys this Worker.

## KV and poem data

The seed collection in `src/index.js` is served only when KV has no `poems` key. Once the editor saves, KV's `poems` value becomes the authoritative full poem array, including an empty array if all poems are intentionally removed. Before replacing or deploying an existing Worker, export/back up the production `poems` value. No one-time cleanup or destructive migration runs automatically.

KV is eventually consistent. The Worker uses a basic KV-backed login throttle, but that is not a substitute for edge rate limiting. For a public production site, add a Cloudflare rate-limiting rule for `POST /api/login` and monitor authentication traffic.

## Security notes

- Login requires the `AUTHOR_PIN` secret; missing secret means login is unavailable (fail closed).
- Successful login issues a random, eight-hour, `HttpOnly`, `Secure`, `SameSite=Strict` session cookie. The PIN is not sent on poem-save requests or stored in browser storage.
- The editor APIs require the session cookie. Logout revokes it in KV.
- Keep Cloudflare credentials and `.dev.vars` out of Git. If a credential was exposed, revoke it and create a replacement.

## Routes

- `/` — bilingual portfolio and poem catalogue
- `/poem/:id` — server-rendered, shareable poem page
- `GET /api/poems` — public list and category data
- `POST /api/login` — establish author session
- `POST /api/logout` — revoke author session
- `PUT /api/poems` — update poem collection (author session required)
