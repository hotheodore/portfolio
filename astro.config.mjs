import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hotheodore.github.io',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
