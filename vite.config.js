import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // برای GitHub Pages
  base: "/lawyer-website/",

  plugins: [react()],
});
