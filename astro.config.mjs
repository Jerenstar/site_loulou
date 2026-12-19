import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  // Dossier où le site est servi, fourni par GitHub Pages au déploiement
  base: process.env.BASE_PATH || '/',
  image: { responsiveStyles: false },
});
