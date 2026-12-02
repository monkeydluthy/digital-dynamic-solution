// The pure parts of scripts/prerender.mjs, kept apart so they can be tested without a
// build (scripts/prerender-lib.test.mjs).
import { join } from 'node:path';

export const ROOT_DIV = /<div id="root"><\/div>/;

const escAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');

const escText = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** build/<page>.html for an address; "/" is build/index.html. */
export function pageFile(outDir, urlPath) {
  const rel = urlPath.replace(/^\/+|\/+$/g, '');
  return rel ? join(outDir, `${rel}.html`) : join(outDir, 'index.html');
}

function replaceOnce(html, pattern, replacement, what) {
  if (!pattern.test(html)) {
    throw new Error(`index.html: no ${what} to set`);
  }
  // a function, so "$" in a title or description is never read as a group reference
  return html.replace(pattern, (...args) => replacement(args));
}

function setMeta(html, attr, key, value) {
  const pattern = new RegExp(
    `(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`
  );
  return replaceOnce(
    html,
    pattern,
    ([, open, close]) => `${open}${escAttr(value)}${close}`,
    `<meta ${attr}="${key}">`
  );
}

/** The shell with no canonical link at all (for build/shell.html). */
export function withoutCanonical(shell) {
  return shell.replace(/[ \t]*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>\n?/, '');
}

/** The shell with this page's title, description, canonical and share tags. */
export function setHead(shell, { title, description, canonical, image }) {
  let html = replaceOnce(
    shell,
    /<title>[^<]*<\/title>/,
    () => `<title>${escText(title)}</title>`,
    '<title>'
  );
  html = replaceOnce(
    html,
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    ([, open, close]) => `${open}${escAttr(canonical)}${close}`,
    '<link rel="canonical">'
  );
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'twitter:title', title);
  html = setMeta(html, 'property', 'twitter:description', description);
  html = setMeta(html, 'property', 'twitter:url', canonical);
  html = setMeta(html, 'property', 'twitter:image', image);
  return html;
}

/**
 * seo/titles.json must be {"/path": {"title": "...", "description": "..."}} with every
 * path a page that is built. Same limits as the SEO pod's own check (70 / 180).
 */
export function checkOverrides(overrides, routes) {
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
    throw new Error('seo/titles.json must be an object keyed by page path');
  }
  for (const [urlPath, meta] of Object.entries(overrides)) {
    if (
      !meta ||
      typeof meta.title !== 'string' ||
      typeof meta.description !== 'string' ||
      !meta.title.trim() ||
      !meta.description.trim()
    ) {
      throw new Error(
        `seo/titles.json: ${urlPath} needs a string title and description`
      );
    }
    if (meta.title.length > 70 || meta.description.length > 180) {
      throw new Error(
        `seo/titles.json: ${urlPath} title/description too long (${meta.title.length}/${meta.description.length}; limits 70/180)`
      );
    }
    if (!routes.includes(urlPath)) {
      throw new Error(
        `seo/titles.json: ${urlPath} is not a page this site builds`
      );
    }
  }
}
