import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    open: true,
    // Proxy API calls to Express backend (avoids CORS in dev)
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  // VITE_ prefix for env vars → import.meta.env.VITE_API_URL
  envPrefix: "VITE_",

  build: {
    outDir: "dist",
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react:    ["react", "react-dom"],
          contexts: [
            "./src/context/AuthContext.jsx",
            "./src/context/NewsContext.jsx",
            "./src/context/AthleteContext.jsx",
            "./src/context/SportsContext.jsx",
            "./src/context/EventContext.jsx",
          ],
        },
      },
    },
  },
});
