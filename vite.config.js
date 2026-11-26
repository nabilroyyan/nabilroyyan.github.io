import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Untuk GitHub Pages project site, build dengan VITE_BASE=/nama-repo/
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss()],
});
