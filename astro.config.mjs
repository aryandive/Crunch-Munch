import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://crunchandmunchpune.in',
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
