// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Pages are prerendered (static) by default. Only /api/* routes opt in to
// server rendering with `export const prerender = false`, which is why an
// adapter is required. This project deploys on Vercel; swap `@astrojs/vercel` for
// another host's adapter (Node, Netlify, Cloudflare...) if you deploy elsewhere.
export default defineConfig({
  site: 'https://juditmasgrau.com',
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({ filter: (page) => !/\/(success|cancel)\/?$/.test(page) }),
  ],
  env: {
    schema: {
      STRIPE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      STRIPE_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_STRIPE_PUBLISHABLE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      SITE_URL: envField.string({ context: 'server', access: 'public', optional: true, default: 'http://localhost:4321' }),
    },
  },
  security: { checkOrigin: true },
});
