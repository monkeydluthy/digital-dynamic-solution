import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkOverrides,
  pageFile,
  setHead,
  withoutCanonical,
  ROOT_DIV,
} from './prerender-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// The real shell, so a change to index.html that breaks a head tag fails here first.
const shell = readFileSync(join(root, 'index.html'), 'utf8');

const page = {
  title: 'SEO in Tampa, FL for Local Service Businesses | DDS',
  description: 'Local SEO for "Tampa Bay" service businesses & more: $1 fixes.',
  canonical: 'https://digitaldynamicsolution.com/services/seo',
  image: 'https://digitaldynamicsolution.com/icons/og-image.png',
};

test('index.html has the empty root and every tag the build sets', () => {
  assert.match(shell, ROOT_DIV);
  assert.doesNotThrow(() => setHead(shell, page));
});

test('setHead gives the page its own title, description, canonical and share tags', () => {
  const html = setHead(shell, page);
  assert.ok(html.includes(`<title>${page.title}</title>`));
  assert.ok(html.includes(`<link rel="canonical" href="${page.canonical}"`));
  for (const key of ['og:url', 'twitter:url']) {
    assert.match(html, new RegExp(`property="${key}"\\s+content="${page.canonical}"`));
  }
  for (const key of ['og:title', 'twitter:title']) {
    assert.match(html, new RegExp(`property="${key}"\\s+content="SEO in Tampa, FL`));
  }
  // quotes and ampersands are escaped; "$1" is not read as a group reference
  assert.ok(
    html.includes('content="Local SEO for &quot;Tampa Bay&quot; service businesses &amp; more: $1 fixes."')
  );
  // nothing of the home page's head is left behind
  assert.ok(!html.includes('<title>DDS – Tampa Bay Digital Marketing for Local Service Businesses</title>'));
  assert.equal(html.match(/<title>/g).length, 1);
  assert.equal(html.match(/rel="canonical"/g).length, 1);
});

test('setHead refuses a shell that is missing a tag', () => {
  const broken = shell.replace(/<link\s+rel="canonical"[^>]*>/, '');
  assert.throws(() => setHead(broken, page), /canonical/);
});

test('the fallback shell carries no canonical', () => {
  const html = withoutCanonical(shell);
  assert.ok(!html.includes('rel="canonical"'));
  assert.match(html, ROOT_DIV);
});

test('each address maps to <page>.html, the home page to index.html', () => {
  assert.equal(pageFile('/out', '/'), '/out/index.html');
  assert.equal(pageFile('/out', '/about'), '/out/about.html');
  assert.equal(pageFile('/out', '/services'), '/out/services.html');
  assert.equal(pageFile('/out', '/services/seo'), '/out/services/seo.html');
});

test('seo/titles.json: {} is fine, a good entry is fine', () => {
  const routes = ['/', '/about'];
  assert.doesNotThrow(() => checkOverrides({}, routes));
  assert.doesNotThrow(() =>
    checkOverrides({ '/about': { title: 'About DDS', description: 'Who we are.' } }, routes)
  );
});

test('seo/titles.json: a bad entry fails the build', () => {
  const routes = ['/', '/about'];
  assert.throws(() => checkOverrides([], routes), /object keyed by page path/);
  assert.throws(() => checkOverrides({ '/about': { title: 'x' } }, routes), /string title and description/);
  assert.throws(
    () => checkOverrides({ '/about': { title: 'x'.repeat(71), description: 'ok' } }, routes),
    /too long/
  );
  assert.throws(
    () => checkOverrides({ '/nope': { title: 'x', description: 'y' } }, routes),
    /not a page this site builds/
  );
});

test('the committed seo/titles.json is valid JSON', () => {
  const overrides = JSON.parse(readFileSync(join(root, 'seo', 'titles.json'), 'utf8'));
  assert.equal(typeof overrides, 'object');
});
