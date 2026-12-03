// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Served from the real domain. GitHub Pages holds the custom domain
  // www.boyles-flooring.com (see public/CNAME); the bare domain redirects to it.
  // There is deliberately no `base` — the site lives at the root now.
  site: 'https://www.boyles-flooring.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  vite: { plugins: [tailwindcss()] },
});
