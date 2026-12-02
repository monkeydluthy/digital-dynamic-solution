import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta } from '../data/seo';

export { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '../data/seo';

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute('content', content);
  }
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

// Keeps the head in step with the route while the visitor moves around the site.
// The first page load already carries the right tags in the served HTML
// (scripts/prerender.mjs, from the same src/data/seo.js).
function PageTitle() {
  const { pathname } = useLocation();
  const { title, description, canonical } = getPageMeta(pathname);

  useEffect(() => {
    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonical);
    setMetaContent('meta[property="twitter:title"]', title);
    setMetaContent('meta[property="twitter:description"]', description);
    setMetaContent('meta[property="twitter:url"]', canonical);
    setCanonical(canonical);
  }, [title, description, canonical]);

  return null;
}

export default PageTitle;
