import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://skrt.in',
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: '_assets',
  },
  image: {
    domains: [],
  },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
