import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // El front pide a /api/... y Vite lo reenvia al servidor de Express, asi
    // el navegador ve todo en el mismo origen y no hay que lidiar con CORS.
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
