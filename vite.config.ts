import { defineConfig } from "vite";

export default defineConfig({
  base: "/ekaterina-belova-site/",
  build: {
    rollupOptions: {
      input: { main: "index.html", promo: "promo.html" },
    },
  },
});
