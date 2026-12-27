import { defineConfig } from 'astro/config';
const site = process.env.SITE_URL || (process.env.CONTEXT === 'production' ? process.env.URL : undefined)
  || 'https://agencia-de-marketing-vila-mascote-sp.contato-marcolopes.workers.dev/';
export default defineConfig({ site, base: process.env.SITE_BASE || '/', trailingSlash: 'always' });
