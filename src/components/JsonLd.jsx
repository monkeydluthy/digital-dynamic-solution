// Structured data for the page it sits on. Rendered as a real <script> element so it is
// in the HTML the server sends (the page is prerendered at build) and is the same
// element after hydration; it leaves the document with its page on navigation.
function JsonLd({ data, id }) {
  // "<" escaped so a value can never close the script element
  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      id={id || 'json-ld-script'}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export default JsonLd;
