import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://snackpack.games',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
