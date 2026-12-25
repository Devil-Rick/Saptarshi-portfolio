import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  define: {
    __INTRO_AVAILABLE__: JSON.stringify(
      existsSync(new URL("./public/media/intro.mp4", import.meta.url)),
    ),
  },
  appType: process.env.NODE_ENV === "production" ? "mpa" : "spa",
  plugins: [react()],
});
