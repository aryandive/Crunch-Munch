import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://crunch-munch.vercel.app',
  compressHTML: true,
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      sourcemap: false,
    },
  },
});
