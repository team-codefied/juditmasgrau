import type Stripe from 'stripe';

/**
 * Order fulfilment hook, called ONLY from the verified webhook.
 *
 * TODO(client): persist orders (database, Google Sheet, email to Judit...).
 * Right now it logs. The in-memory set below de-duplicates retries within a
 * single server process; for production use a durable store keyed by
 * `event.id` / `session.id` so retries after a restart stay idempotent.
 */
const seen = new Set<string>();

export function alreadyProcessed(eventId: string): boolean {
  return seen.has(eventId);
}

/** Call only after the handler succeeded, so failed events are retried. */
export function markProcessed(eventId: string) {
  seen.add(eventId);
  if (seen.size > 5000) seen.delete(seen.values().next().value as string);
}

export async function fulfillPaidSession(session: Stripe.Checkout.Session) {
  const shipping = session.collected_information?.shipping_details;
  const dedication = session.custom_fields?.find((f) => f.key === 'dedication')?.text?.value;
  console.info('[stripe] PAID', {
    session: session.id,
    product: session.metadata?.productId,
    quantity: session.metadata?.quantity,
    email: session.customer_details?.email,
    ship_to: shipping?.name,
    dedication,
  });
}

export async function recordFailedSession(session: Stripe.Checkout.Session, reason: string) {
  console.warn('[stripe]', reason, session.id);
}
