import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the project under /<repo-name>/.
// Override with VITE_BASE=/ for local or custom-domain deployments.
const base = process.env.VITE_BASE ?? '/life-atlas/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
  },
});
