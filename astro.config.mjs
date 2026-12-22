// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from "@astrojs/mdx";
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://jeffkhuu.github.io',
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Fira Mono",
      cssVariable: "--font-firamono"
    }
  ],
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()]
  } 
});