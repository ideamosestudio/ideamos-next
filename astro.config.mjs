import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const repo = process.env.GITHUB_ACTIONS ? '/ideamos-next' : '';

export default defineConfig({
  site: 'https://ideamosestudio.github.io',
  base: repo,
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  build: { format: 'directory' }
});
