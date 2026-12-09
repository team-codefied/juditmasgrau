import type { APIRoute } from 'astro';
import type Stripe from 'stripe';
import { STRIPE_WEBHOOK_SECRET } from 'astro:env/server';
import { getStripe } from '../../lib/stripe';
import { alreadyProcessed, markProcessed, fulfillPaidSession, recordFailedSession } from '../../lib/orders';

export const prerender = false;

const text = (body: string, status: number) => new Response(body, { status });

export const POST: APIRoute = async ({ request }) => {
  const stripe = getStripe();
  if (!stripe || !STRIPE_WEBHOOK_SECRET) return text('Webhook not configured', 503);

  const signature = request.headers.get('stripe-signature');
  if (!signature) return text('Missing signature', 400);

  // The signature is computed over the RAW body, so never parse it first.
  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(payload, signature, STRIPE_WEBHOOK_SECRET);
  } catch {
    return text('Invalid signature', 400);
  }

  if (alreadyProcessed(event.id)) return text('Already processed', 200);

  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const session = event.data.object as Stripe.Checkout.Session;
        // Only fulfil when Stripe says the money is in (not on the redirect).
        if (session.payment_status === 'paid') await fulfillPaidSession(session);
        break;
      }
      case 'checkout.session.async_payment_failed':
        await recordFailedSession(event.data.object as Stripe.Checkout.Session, 'async payment failed');
        break;
      case 'checkout.session.expired':
        await recordFailedSession(event.data.object as Stripe.Checkout.Session, 'session expired');
        break;
    }
  } catch (err) {
    console.error('[stripe] webhook handler error', err instanceof Error ? err.message : err);
    return text('Handler error', 500); // Stripe will retry
  }
  markProcessed(event.id);
  return text('ok', 200);
};
