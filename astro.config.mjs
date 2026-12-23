// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Преглед живи на GitHub Pages. За прави домен поставити SITE_URL и BASE_PATH=/.
const site = process.env.SITE_URL ?? 'https://ciciban71.github.io';
const base = process.env.BASE_PATH ?? '/mala_mlekara';

export default defineConfig({
  site,
  base,
  compressHTML: true,
  build: { assets: '_assets' },
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      // Vollkorn и Commissioner имају српске облике слова (б, г, д, п, т).
      provider: fontProviders.local(),
      name: 'Vollkorn',
      cssVariable: '--font-vollkorn',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/vollkorn-600.woff2'], weight: '600', style: 'normal' },
          { src: ['./src/assets/fonts/vollkorn-500i.woff2'], weight: '500', style: 'italic' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Commissioner',
      cssVariable: '--font-commissioner',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/commissioner-400.woff2'], weight: '400', style: 'normal' },
          { src: ['./src/assets/fonts/commissioner-600.woff2'], weight: '600', style: 'normal' }
        ]
      }
    }
  ]
});
