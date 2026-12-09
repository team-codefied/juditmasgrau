// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// Pages are prerendered (static) by default. Only /api/* routes opt in to
// server rendering with `export const prerender = false`, which is why an
// adapter is required. Swap `@astrojs/node` for your host's adapter
// (Vercel, Netlify, Cloudflare...) if you deploy elsewhere. See README.md.
export default defineConfig({
  site: 'https://juditmasgrau.com',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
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
