# juditmasgrau.com (Astro)

Author site for Judit Masgrau Gomollón, ES/CA. Built with Astro 6+, TypeScript, plain CSS, `@astrojs/node` adapter, Stripe Checkout.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + production build into dist/
node dist/server/entry.mjs   # run the built site (HOST/PORT env vars supported)
```

Pages are prerendered static HTML. Only `/api/*` runs on the server (needs the Node adapter, or swap it for your host's adapter in `astro.config.mjs`).

## Environment variables (`.env.example`)

| Variable | Purpose |
|---|---|
| `STRIPE_SECRET_KEY` | Server-only. Use a `sk_test_...` key until going live. |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` from the webhook endpoint in the Stripe dashboard. |
| `PUBLIC_STRIPE_PUBLISHABLE_KEY` | Declared for future Stripe.js use. Hosted Checkout redirect does not need it today. |
| `SITE_URL` | Public origin, used for Stripe success/cancel URLs (`https://juditmasgrau.com` in production). |

Without the keys, "Pedir firmado" falls back to a pre-filled email (the original behaviour). Nothing charges anyone until keys are set.

## Stripe

- `POST /api/create-checkout-session`: validates `productId` (whitelist) and `quantity` (1-5). **Prices live in `src/config/site.ts`** (Feli 14 EUR, Tomás 16 EUR); the client never sends an amount. Collects Spain shipping address, phone, and a "dedication name" custom field.
- `POST /api/stripe-webhook`: verifies the signature on the raw body, de-duplicates by event id, fulfils only when `payment_status === 'paid'`. Fulfilment (`src/lib/orders.ts`) currently **logs only**.
- Webhook events to enable: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`. Local testing: `stripe listen --forward-to localhost:4321/api/stripe-webhook`.
- `/success` never claims the order is paid; it only thanks the buyer. Payment truth comes from the webhook.

## Still to configure (TODO)

1. Real Facebook and YouTube URLs: `SITE.social` in `src/config/site.ts` (currently the platforms' home pages).
2. Stripe keys + webhook endpoint (above), tested in test mode before going live.
3. Persist paid orders (`src/lib/orders.ts`): database, sheet or email to Judit. The idempotency set is in-memory only.
4. Newsletter: `NEWSLETTER_FORM` in `src/pages/index.astro` (MailerLite URL). Until set, sign-ups open a pre-filled email.
5. Stripe wordmark: the footer uses the official Stripe "S" mark (Simple Icons). To show the full wordmark, drop Stripe's official SVG from stripe.com/newsroom/brand-assets into `src/assets` and swap it in `Footer.astro`.
6. `public/og-image.jpg` is cropped from the portrait. Replace with a designed share image if wanted.

`legacy/` holds the original single-file HTML for reference; it is not served.
