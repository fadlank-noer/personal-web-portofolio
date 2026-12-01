// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// Plugins
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Resolve the project root from this config file's own location, so the Vite
// dev-server fs allow list stays valid even if the folder moves or is renamed.
const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  site: "https://fadlank.web.id",
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        allow: [projectRoot],
      },
    },
  },

  // SPA-ready: static output for speed, no server secrets
  output: "static",

  integrations: [
    sitemap(),
  ],
});
