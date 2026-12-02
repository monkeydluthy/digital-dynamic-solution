// Write one HTML file per public page into build/, each with its own head tags and
// its rendered body, so the server sends the real page and not an empty shell.
//
// Runs last in `npm run build`, after `vite build` (build/index.html with an empty
// <div id="root">) and `vite build --ssr src/entry-prerender.jsx --outDir dist-ssr`
// (the Node bundle imported here). For every address in PRERENDER_ROUTES
// (src/data/seo.js):
//   /                -> build/index.html
//   /about           -> build/about.html
//   /services/seo    -> build/services/seo.html
// (<page>.html, not <page>/index.html, so Netlify serves /about with no redirect to
// /about/.) build/shell.html keeps the EMPTY root for the catch-all in
// public/_redirects: an address with no page of its own must not be handed the home
// page's markup to hydrate against.
//
// Title, description and canonical come from getPageMeta(), which already applies
// seo/titles.json (the SEO pod's override file), so the built HTML and the browser
// always agree.
//
// The build fails (non-zero) when a page renders empty or without an <h1>, a head tag
// cannot be set, or seo/titles.json is malformed. A broken page never ships quietly.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  checkOverrides,
  pageFile,
  setHead,
  withoutCanonical,
  ROOT_DIV,
} from './prerender-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'build');
const ssrDir = join(root, 'dist-ssr');

async function main() {
  const entry = join(ssrDir, 'entry-prerender.js');
  if (!existsSync(entry)) {
    throw new Error(
      `${entry} missing: run \`vite build --ssr src/entry-prerender.jsx --outDir dist-ssr\` first`
    );
  }
  const overrides = JSON.parse(
    readFileSync(join(root, 'seo', 'titles.json'), 'utf8')
  );
  const { render, getPageMeta, PRERENDER_ROUTES, OG_IMAGE } = await import(
    pathToFileURL(entry).href
  );
  checkOverrides(overrides, PRERENDER_ROUTES);

  const shell = readFileSync(join(outDir, 'index.html'), 'utf8');
  if (!ROOT_DIV.test(shell)) {
    throw new Error('build/index.html has no empty <div id="root"></div>');
  }
  // The shell answers for addresses that have no page: it must not claim to be the
  // home page. PageTitle sets the canonical in the browser, as it always has.
  writeFileSync(join(outDir, 'shell.html'), withoutCanonical(shell));

  const seen = new Map();
  for (const urlPath of PRERENDER_ROUTES) {
    const meta = getPageMeta(urlPath);
    const body = render(urlPath);
    if (!body || body.length < 500 || !/<h1[\s>]/i.test(body)) {
      throw new Error(
        `${urlPath}: rendered HTML is empty or has no <h1> (${body?.length ?? 0} chars)`
      );
    }
    const html = setHead(shell, { ...meta, image: OG_IMAGE }).replace(
      ROOT_DIV,
      () => `<div id="root">${body}</div>`
    );
    const file = pageFile(outDir, urlPath);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);

    // Two pages that each claim to be the original of the same title is a mistake;
    // a page whose canonical points at another page is the declared duplicate.
    const selfCanonical = meta.canonical.endsWith(urlPath === '/' ? '/' : urlPath);
    if (selfCanonical) {
      if (seen.has(meta.title)) {
        console.warn(
          `warning: ${urlPath} and ${seen.get(meta.title)} share the title "${meta.title}"`
        );
      }
      seen.set(meta.title, urlPath);
    }
    console.log(`prerendered ${urlPath} (${body.length} chars)`);
  }
  console.log(`${PRERENDER_ROUTES.length} pages written to build/`);
  rmSync(ssrDir, { recursive: true, force: true }); // not published
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
