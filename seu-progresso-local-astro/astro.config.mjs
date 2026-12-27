import { defineConfig } from 'astro/config';
const site = process.env.SITE_URL || (process.env.CONTEXT === 'production' ? process.env.URL : undefined);
export default defineConfig({ site, base: process.env.SITE_BASE || '/', trailingSlash: 'always' });
