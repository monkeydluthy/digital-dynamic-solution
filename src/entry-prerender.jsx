// Build-time rendering (scripts/prerender.mjs).
//
// `vite build --ssr src/entry-prerender.jsx` bundles this file for Node. The script
// calls render(path) for each address in PRERENDER_ROUTES and writes the result, with
// that page's own head tags from getPageMeta(path), to build/<path>.html. The browser
// bundle then hydrates the markup (src/main.jsx).
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

export { PRERENDER_ROUTES, getPageMeta, OG_IMAGE, SITE_ORIGIN } from './data/seo';

export function render(path) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
