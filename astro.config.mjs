// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Endereço final do site no GitHub Pages
  site: 'https://cauamendesdev07.github.io',
  // O repo se chama "portfolio", então tudo é servido em /portfolio
  base: '/portfolio',
});
