import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jeffjames.fyi',
  integrations: [mdx(), sitemap({ customPages: ['https://jeffjames.fyi/labs/investigation-001-harvey-lab/'] })],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
