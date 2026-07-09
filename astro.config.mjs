// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  fonts: [{
    provider: fontProviders.fontsource(),
    name: 'Plus Jakarta Sans',
    cssVariable: '--font-jakarta',
    weights: [400, 600, 700]
  }],

  vite: {
    plugins: [tailwindcss()]
  }
});