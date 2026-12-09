import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://primelayerai.uk',
  integrations: [tailwind()],
  output: 'static',
  build: {
    inlineStylesheets: 'never'
  }
});