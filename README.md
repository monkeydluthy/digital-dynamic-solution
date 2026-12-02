# Digital Dynamic Solution

Marketing site for **Digital Dynamic Solution** — a Tampa Bay agency focused on social media, web design & SEO, and custom app development for local businesses and home-service contractors.

**Live site:** [digitaldynamicsolution.com](https://digitaldynamicsolution.com)

---

## What this repo is

A React single-page app for the company website, including:

- Core service pages (Social Media, Web Design & SEO, Custom App Development)
- Portfolio + case studies
- Product pages for **Nexus** and **NightSync**
- Contact form (delivers to `luthdigitalconsult@gmail.com`)

Brand guidance lives in [`docs/DDS_Brand_Kit_Build_Spec.md`](docs/DDS_Brand_Kit_Build_Spec.md).

---

## Stack

| Layer | Tools |
| --- | --- |
| UI | React 18, React Router |
| Styling | Tailwind CSS, Poppins |
| Motion | Framer Motion |
| Build | Vite; every public page is prerendered to its own HTML file |
| Hosting | Netlify (deploys from `main`) |

---

## Getting started

```bash
npm install
npm start
```

App runs at [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build → build/ (one HTML file per public page)
npm run preview # serve build/ locally
npm test        # checks on the prerender step
```

### How a page gets its HTML

`npm run build` runs three steps: the Vite build, a Node build of
`src/entry-prerender.jsx`, then `scripts/prerender.mjs`. The last one renders every
address in `PRERENDER_ROUTES` and writes `build/<page>.html` with that page's own
title, description, canonical and share tags and its rendered content. The browser
bundle then takes over that markup. An address with no page of its own is served
`build/shell.html` (the last line of `public/_redirects`).

- **Titles and descriptions** live in `src/data/seo.js`, one entry per page. A new page
  needs a route in `src/App.jsx` and an entry there.
- **`seo/titles.json`** is the SEO pod's override file
  (`{"/path": {"title": "...", "description": "..."}}`). An entry wins over
  `src/data/seo.js`, in the built HTML and in the browser. `{}` changes nothing.
- A page's first render must not depend on the query string or on anything only the
  browser knows (the built HTML has neither). Put that in a `useEffect`, as
  `src/pages/Contact.jsx` does for its prefilled message.
- The build fails if a page renders empty or without an `<h1>`.

---

## Project structure

```
src/
  components/   # Header, Footer, shared UI
  pages/        # Routes (Home, Services, Portfolio, Nexus, NightSync, …)
  assets/       # Brand images, portfolio logos, product screenshots
  data/seo.js   # Title, description and canonical for every page
index.html      # The HTML shell every page is built from
public/         # Static assets, _redirects, sitemap
scripts/        # prerender.mjs (the build's last step) and its tests
seo/titles.json # SEO pod title/description overrides
docs/           # Brand kit / build notes
build/          # Production output (not committed; Netlify builds it)
```

---

## Contact

- **Phone / text:** 813.997.0321
- **Email:** luthdigitalconsult@gmail.com
- **Location:** Tampa, Florida

---

## License

Private business site. All rights reserved.
