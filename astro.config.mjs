import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://peddagovindapalli.github.io',
  base: '/pgp-website',
  i18n: {
    defaultLocale: 'te',
    locales: ['te', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
  },
});
