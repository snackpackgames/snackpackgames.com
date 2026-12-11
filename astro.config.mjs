import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://snackpackgames.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
