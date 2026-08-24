import { defineConfig } from "@solidjs/start/config";
import UnoCSS from "unocss/vite";

export default defineConfig({
  ssr: false,
  client: {
    router: {
      hydrate: true,
    },
  },
  vite: {
    plugins: [UnoCSS()],
  },
});
