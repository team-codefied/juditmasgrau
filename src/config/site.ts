/**
 * Central site configuration. Edit values here, not in components.
 */
export const SITE = {
  name: 'Judit Masgrau Gomollón',
  url: 'https://juditmasgrau.com',
  email: 'masgraujudith@gmail.com',
  /**
   * TODO(client): replace with Judit's real profile URLs.
   * These are generic placeholders (the platforms' home pages) so no
   * profile is invented. Set to '' to hide an icon.
   */
  social: {
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/',
  },
} as const;

export type Lang = 'es' | 'ca';

/** Amazon.es links. Primary links are the ones supplied for the site. */
export const AMAZON = {
  feli: {
    primary: 'https://www.amazon.es/FELI-DAVID-LENGUAJE-LOS-VALIENTES-ebook/dp/B0HN3HGBZ7/',
    paperback: 'https://www.amazon.es/dp/1969282517',
    catalan: 'https://www.amazon.es/dp/1969282606',
  },
  tomas: {
    primary:
      'https://www.amazon.es/Tom%C3%A1s-campesino-Conchita-Masgrau-Gomoll%C3%B3n-ebook/dp/B0HS67P8KM/',
    catalan: 'https://www.amazon.es/dp/1969282614',
  },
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
