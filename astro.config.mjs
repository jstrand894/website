import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jackson-strand.com',
  // keep the spaces between inline elements (Astro 7's default strips them across line breaks)
  compressHTML: true,
  integrations: [sitemap()],
  // GitHub Pages serves the built site from /docs on main
  outDir: './docs',
});
