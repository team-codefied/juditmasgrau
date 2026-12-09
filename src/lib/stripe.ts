import Stripe from 'stripe';
import { STRIPE_SECRET_KEY } from 'astro:env/server';

let client: Stripe | undefined;

/** Returns a Stripe client, or null when no secret key is configured. */
export function getStripe(): Stripe | null {
  if (!STRIPE_SECRET_KEY) return null;
  client ??= new Stripe(STRIPE_SECRET_KEY);
  return client;
}
