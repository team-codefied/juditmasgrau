/**
 * Central site configuration. Edit values here, not in components.
 */
export const SITE = {
  name: 'Judit Masgrau Gomollón',
  url: 'https://juditmasgrau.com',
  email: 'masgraujudith@gmail.com',
  /** Judit's author pages only. Never link her personal Facebook. */
  social: {
    facebook: 'https://www.facebook.com/judit.masgrau.gomollon.escritora/',
    instagram: 'https://instagram.com/juditmasgrauescritora',
  },
} as const;

/**
 * MailerLite hosted sign-up form URL (from Judit's own account), one per
 * language. While empty, sign-ups open a pre-filled email. See NEWSLETTER.md.
 */
export const NEWSLETTER_FORM = { es: '', ca: '' };

export type Lang = 'es' | 'ca';

/**
 * Amazon.es links per edition. Empty string = link not supplied yet, so that
 * button is not shown. Paste the URL here to add it.
 */
export const AMAZON = {
  feliEs: {
    kindle: 'https://www.amazon.es/FELI-DAVID-LENGUAJE-LOS-VALIENTES-ebook/dp/B0HN3HGBZ7/',
    paperback: 'https://www.amazon.es/dp/1969282517',
  },
  feliCa: { kindle: '', paperback: 'https://www.amazon.es/dp/1969282606' },
  tomasEs: {
    kindle: 'https://www.amazon.es/Tom%C3%A1s-campesino-Conchita-Masgrau-Gomoll%C3%B3n-ebook/dp/B0HS67P8KM/',
    paperback: '',
  },
  tomasCa: { kindle: '', paperback: 'https://www.amazon.es/dp/1969282614' },
} as const;

/**
 * Judit's own Stripe Payment Links (live), from the 17 Dec 2026 update pack.
 * One per book; both languages of a book share it. Empty string = that book
 * falls back to the server Checkout route, then to a pre-filled email.
 */
export const PAYMENT_LINKS = {
  feli: 'https://buy.stripe.com/3cI28r3jZe7c1Pz64Se7m00', // 14 EUR
  tomas: 'https://buy.stripe.com/8x26oH7Af9QW65P9h4e7m01', // 16 EUR
} as const;

/**
 * Signed copies sold through Stripe Checkout.
 * Amounts live ONLY on the server (see /api/create-checkout-session):
 * the browser sends a product id, never a price.
 * Prices from the original site: Feli 14 EUR, Tomás 16 EUR, shipping in Spain included.
 */
export const SIGNED_PRODUCTS = {
  feliEs: { id: 'feliEs', lang: 'es', unitAmount: 1400, name: 'Feli, David y el lenguaje de los valientes (firmado)' },
  feliCa: { id: 'feliCa', lang: 'ca', unitAmount: 1400, name: 'Feli, David i el llenguatge dels valents (signat)' },
  tomasEs: { id: 'tomasEs', lang: 'es', unitAmount: 1600, name: 'Tomás el campesino y la oruga Conchita (firmado)' },
  tomasCa: { id: 'tomasCa', lang: 'ca', unitAmount: 1600, name: 'Tomàs el pagès i l’eruga Conxita (signat)' },
} as const;

export type ProductId = keyof typeof SIGNED_PRODUCTS;
export const MAX_QUANTITY = 5;
