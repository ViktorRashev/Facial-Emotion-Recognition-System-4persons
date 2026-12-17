import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev сървърът се стартира с `npm run dev` и работи на http://localhost:5500.
// Камерата изисква localhost или HTTPS, а localhost е позволен.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5500,
    open: true
  },
  test: {
    environment: "node"
  }
});
