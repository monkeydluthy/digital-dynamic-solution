import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The published folder stays `build` (what Netlify has always served for this site).
// `npm run build` = this client build, then the Node bundle of src/entry-prerender.jsx,
// then scripts/prerender.mjs, which writes one HTML file per public page.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
    assetsDir: 'static',
  },
  // react-icons 4 ships ES modules Node cannot load as-is; bundle it into the
  // prerender build instead of leaving it as an import
  ssr: { noExternal: ['react-icons'] },
  server: { port: 3000 },
});
