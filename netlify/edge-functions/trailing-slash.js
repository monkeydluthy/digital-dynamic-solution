// One address per page. Every page here is built as `<name>.html`, and its
// canonical is the address WITHOUT a trailing slash, but Netlify answers 200 at
// both `/about` and `/about/`, so Google has two addresses for each page
// (SEO pod run 20261224T215951Z: 20 pages). Netlify's redirect rules cannot
// tell the two apart (they ignore a trailing slash), so this runs first and
// sends the slash form to the other with a 301, keeping the query string.
//
// `pattern` limits it to addresses that end in a slash and are not the home
// page, so no other request invokes it.
export function target(requestUrl) {
  const url = new URL(requestUrl);
  if (url.pathname.length <= 1 || !url.pathname.endsWith('/')) return null;
  url.pathname = url.pathname.replace(/\/+$/, '') || '/';
  return url.toString();
}

export default async (request) => {
  const to = target(request.url);
  if (to && to !== request.url) return Response.redirect(to, 301);
  return undefined;
};

export const config = { pattern: '^/.+/$' };
