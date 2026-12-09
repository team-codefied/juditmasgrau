import type { APIRoute } from 'astro';
import { SITE_URL } from 'astro:env/server';
import { getStripe } from '../../lib/stripe';
import { SIGNED_PRODUCTS, MAX_QUANTITY, type ProductId } from '../../config/site';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const stripe = getStripe();
  if (!stripe) return json({ error: 'payments_not_configured' }, 503);

  let input: any;
  try { input = await request.json(); } catch { return json({ error: 'invalid_json' }, 400); }

  // Server-side validation. The client only chooses a known product id and a
  // small quantity; the price always comes from SIGNED_PRODUCTS.
  const productId = String(input?.productId ?? '');
  if (!Object.hasOwn(SIGNED_PRODUCTS, productId)) return json({ error: 'unknown_product' }, 400);
  const product = SIGNED_PRODUCTS[productId as ProductId];
  const quantity = Number(input?.quantity);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) return json({ error: 'invalid_quantity' }, 400);
  const lang = input?.locale === 'ca' ? 'ca' : 'es';

  const origin = (SITE_URL ?? 'http://localhost:4321').replace(/\/$/, '');

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'es', // Stripe Checkout has no Catalan locale
      line_items: [
        { quantity, price_data: { currency: 'eur', unit_amount: product.unitAmount, product_data: { name: product.name } } },
      ],
      shipping_address_collection: { allowed_countries: ['ES'] },
      phone_number_collection: { enabled: true },
      custom_fields: [
        {
          key: 'dedication',
          type: 'text',
          optional: false,
          label: { type: 'custom', custom: lang === 'ca' ? 'Nom per a la dedicatòria' : 'Nombre para la dedicatoria' },
          text: { maximum_length: 60 },
        },
      ],
      metadata: { productId: product.id, quantity: String(quantity), lang: product.lang },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
    });
    return json({ url: session.url });
  } catch (err) {
    console.error('[stripe] create session failed', err instanceof Error ? err.message : err);
    return json({ error: 'checkout_failed' }, 502);
  }
};

export const ALL: APIRoute = () => json({ error: 'method_not_allowed' }, 405);
