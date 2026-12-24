import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { target, config } from '../netlify/edge-functions/trailing-slash.js';

const O = 'https://digitaldynamicsolution.com';

test('a page with a trailing slash goes to the address without it', () => {
  assert.equal(target(`${O}/about/`), `${O}/about`);
  assert.equal(target(`${O}/services/seo/`), `${O}/services/seo`);
  assert.equal(target(`${O}/pricing//`), `${O}/pricing`);
});

test('the query string is kept', () => {
  assert.equal(target(`${O}/contact/?ref=x&a=1`), `${O}/contact?ref=x&a=1`);
});

test('the home page and slash-less addresses are left alone', () => {
  assert.equal(target(`${O}/`), null);
  assert.equal(target(`${O}`), null);
  assert.equal(target(`${O}/about`), null);
  assert.equal(target(`${O}/static/index-abc.js`), null);
});

test('the handler answers 301 with the new address, or passes the request on', async () => {
  const res = await handler(new Request(`${O}/about/`));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), `${O}/about`);
  assert.equal(await handler(new Request(`${O}/about`)), undefined);
  assert.equal(await handler(new Request(`${O}/`)), undefined);
});

test('the pattern only matches addresses that end in a slash below the home page', () => {
  const re = new RegExp(config.pattern);
  for (const p of ['/about/', '/services/seo/', '/case-studies/']) assert.ok(re.test(p), p);
  for (const p of ['/', '/about', '/static/a.css', '/services/seo']) assert.ok(!re.test(p), p);
});
