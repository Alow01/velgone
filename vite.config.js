import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Le nom du site et ses textes de présentation sont dans site.config.json :
// c'est le SEUL endroit à modifier pour renommer le site.
//   - dans les pages HTML : {{name}}, {{tagline}}, {{description}}
//   - dans le JavaScript   : la constante globale __SITE__
const SITE = JSON.parse(readFileSync(resolve(import.meta.dirname, 'site.config.json'), 'utf-8'));
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export default defineConfig({
  // base './' : le site marche aussi bien sur GitHub Pages (sous-dossier du repo)
  // qu'en local ou sur un autre hébergement.
  base: './',
  define: { __SITE__: JSON.stringify(SITE) },
  plugins: [{
    name: 'site-config',
    transformIndexHtml: (html) => html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in SITE ? escHtml(SITE[k]) : m)),
  }],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        station: resolve(import.meta.dirname, 'station.html'),
      },
    },
    chunkSizeWarningLimit: 2000,
  },
});
