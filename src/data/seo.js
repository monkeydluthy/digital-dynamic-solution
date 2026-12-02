// Per-route head tags: title, meta description, canonical. ONE source for
//   - the browser (src/components/PageTitle.jsx updates the head on navigation), and
//   - the build (scripts/prerender.mjs writes each route's own HTML file with these
//     tags and the page's rendered body, so the server sends real HTML per page).
//
// seo/titles.json — {"/path": {"title": "...", "description": "..."}} — is the DDS SEO
// pod's override file (dds-agents `python -m seopod.titles pr`: one PR that edits only
// that file). An entry there wins over the values below, in the browser and in the
// built HTML alike. {} changes nothing.
import { matchPath } from 'react-router-dom';
import { getTierBySlug, SITE_ORIGIN, TIERS } from './pricing';
import { PRICING_CONTENT } from './pricingContent';
import {
  SOCIAL_MEDIA_TITLE,
  SOCIAL_MEDIA_DESCRIPTION,
} from './socialMediaPage';
import { WEB_DESIGN_TITLE, WEB_DESIGN_DESCRIPTION } from './webDesignPage';
import { SEO_TITLE, SEO_DESCRIPTION } from './seoPage';
import { GBP_TITLE, GBP_DESCRIPTION } from './gbpPage';
import titleOverrides from '../../seo/titles.json';

export { SITE_ORIGIN };

export const OG_IMAGE = `${SITE_ORIGIN}/icons/og-image.png`;

export const DEFAULT_TITLE =
  'DDS – Tampa Bay Digital Marketing for Local Service Businesses';

export const NOT_FOUND_TITLE = 'Page Not Found | DDS';

export const DEFAULT_DESCRIPTION =
  'Tampa Bay digital marketing for local service businesses — social media, web design, SEO, and custom software. Month-to-month, with tracked results.';

const CASE_STUDY_TITLES = {
  'signature-tree':
    'DDS – Signature Tree & Home | Tampa Bay Digital Marketing Case Study',
  'ma-stump-grinding':
    'DDS – M&A Stump Grinding | Tampa Bay Digital Marketing Case Study',
  'all-structure':
    'DDS – All Structure Maintenance | Tampa Bay Digital Marketing Case Study',
  lyfestyle:
    'DDS – Lyfestyle Tattoos | Tampa Bay Digital Marketing Case Study',
};

// One description per case study, each from facts stated on that page.
const CASE_STUDY_DESCRIPTIONS = {
  'signature-tree':
    'How Signature Tree & Home in Tampa Bay gained 100+ new customers and 48 new Google reviews from social media management by DDS.',
  'ma-stump-grinding':
    'How M&A Stump Grinding in Thonotosassa, FL earned 39 Google reviews in 6 months on a brand-new Google Business Profile set up by DDS.',
  'all-structure':
    'How DDS built All Structure Maintenance, a Meriden, CT general contractor, a custom lead-generation website with full conversion tracking.',
  lyfestyle:
    'How Lyfestyle Tattoos in Tampa Bay grew from 0 to 2,100 followers with a custom website and social media built from scratch by DDS.',
};

const PAGE_META = [
  {
    path: '/',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  {
    path: '/services',
    title: 'DDS – Tampa Bay Digital Marketing Services for Local Businesses',
    description:
      'Social media, web design & SEO, and custom apps for Tampa Bay local service businesses — month-to-month, with tracked results.',
  },
  {
    path: '/pricing',
    title: 'Social Media Management Pricing | Tampa Bay | DDS',
    description:
      'Transparent social media management pricing for local businesses: Starter $400, Growth $750, Pro $1,500 per month. Month-to-month, no contracts.',
  },
  {
    path: '/about',
    title: 'DDS – Tampa Bay Digital Marketing Agency for Local Service Businesses',
    description:
      'Digital Dynamic Solution is a Tampa Bay digital marketing agency helping local service businesses get found, followed, and booked.',
  },
  {
    path: '/contact',
    title: 'DDS – Contact Tampa Bay Digital Marketing for Local Service Businesses',
    description:
      'Talk with DDS about Tampa Bay digital marketing for your local service business — call or text 813.997.0321.',
  },
  {
    path: '/portfolio',
    title: 'DDS – Tampa Bay Digital Marketing Portfolio for Local Service Businesses',
    description:
      'Real Tampa Bay digital marketing work for local service businesses, contractors, and custom products.',
  },
  {
    path: '/services/web-design',
    title: WEB_DESIGN_TITLE,
    description: WEB_DESIGN_DESCRIPTION,
  },
  {
    path: '/web-design',
    title: WEB_DESIGN_TITLE,
    description: WEB_DESIGN_DESCRIPTION,
  },
  {
    path: '/web-design-seo',
    title: WEB_DESIGN_TITLE,
    description: WEB_DESIGN_DESCRIPTION,
  },
  {
    path: '/internet-marketing',
    title: 'DDS – Tampa Bay Internet Marketing for Local Service Businesses',
    description:
      'Internet marketing for Tampa Bay local service businesses — campaigns, tracking, and ROI focused on booked work.',
  },
  {
    path: '/consulting',
    title: 'DDS – Tampa Bay Custom App Development for Local Service Businesses',
    description:
      'Custom web apps, SaaS, and automation for Tampa Bay local service businesses — from first wireframe to launched product.',
    // Same page as /app-development (the address the site links to and the sitemap
    // lists); /consulting 301s there (public/_redirects)
    canonicalPath: '/app-development',
  },
  {
    path: '/app-development',
    title: 'DDS – Tampa Bay Custom App Development for Local Service Businesses',
    description:
      'Custom web apps, SaaS, and automation for Tampa Bay local service businesses — from first wireframe to launched product.',
  },
  {
    path: '/social-media',
    title: SOCIAL_MEDIA_TITLE,
    description: SOCIAL_MEDIA_DESCRIPTION,
  },
  {
    path: '/services/seo',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  {
    path: '/seo',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    canonicalPath: '/services/seo',
  },
  {
    path: '/services/google-business-profile',
    title: GBP_TITLE,
    description: GBP_DESCRIPTION,
  },
  {
    path: '/logo-design',
    title: 'DDS – Tampa Bay Logo Design for Local Service Businesses',
    description:
      'Logo and brand identity design for Tampa Bay local service businesses.',
  },
  {
    path: '/website-maintenance',
    title: 'DDS – Tampa Bay Website Maintenance for Local Service Businesses',
    description:
      'Website monitoring, updates, backups, and support for Tampa Bay local service businesses.',
  },
  {
    path: '/sm-maintenance',
    title: 'DDS – Tampa Bay Social Media Maintenance for Local Service Businesses',
    description:
      'Ongoing social media management for Tampa Bay local service businesses — consistent posting, reviews, and reporting.',
  },
  {
    path: '/content-creation',
    title: 'DDS – Tampa Bay Content Creation for Local Service Businesses',
    description:
      'Content creation for Tampa Bay local service businesses — writing and creative that supports bookings and local SEO.',
  },
  {
    path: '/nexus',
    title: 'DDS – Nexus | Tampa Bay Marketing Intelligence Platform',
    description:
      'Nexus is the Tampa Bay marketing intelligence platform DDS built to run multi-client social and marketing operations.',
  },
  {
    path: '/nightsync',
    title: 'DDS – NightSync | Tampa Bay Nightlife App',
    description:
      'NightSync is a Tampa Bay nightlife social web app designed and built by Digital Dynamic Solution.',
  },
];

// Addresses that 301 elsewhere (public/_redirects) and so get no HTML file of their own.
const REDIRECTED = ['/web-design', '/web-design-seo', '/seo', '/consulting'];

/** Every public address that is built as its own HTML file. */
export const PRERENDER_ROUTES = [
  ...PAGE_META.map((entry) => entry.path).filter(
    (path) => !REDIRECTED.includes(path)
  ),
  ...TIERS.map((tier) => `/pricing/${tier.slug}`),
  ...Object.keys(CASE_STUDY_TITLES).map((slug) => `/case-studies/${slug}`),
];

function withOverride(pathname, meta) {
  const key = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const override = titleOverrides[key];
  if (
    override &&
    typeof override.title === 'string' &&
    typeof override.description === 'string'
  ) {
    return { ...meta, title: override.title, description: override.description };
  }
  return meta;
}

function basePageMeta(pathname) {
  const caseMatch = matchPath(
    { path: '/case-studies/:slug', end: true },
    pathname
  );
  if (caseMatch) {
    const slug = caseMatch.params.slug;
    return {
      title:
        CASE_STUDY_TITLES[slug] ||
        'DDS – Tampa Bay Digital Marketing Case Study',
      description:
        CASE_STUDY_DESCRIPTIONS[slug] ||
        'A Tampa Bay digital marketing case study from Digital Dynamic Solution — results for a local service business.',
      canonical: `${SITE_ORIGIN}/case-studies/${slug}`,
    };
  }

  const pricingMatch = matchPath(
    { path: '/pricing/:slug', end: true },
    pathname
  );
  if (pricingMatch) {
    const slug = pricingMatch.params.slug;
    const tier = getTierBySlug(slug);
    const content = PRICING_CONTENT[slug];
    if (tier && content) {
      return {
        title: content.title,
        description: content.meta,
        canonical: `${SITE_ORIGIN}/pricing/${slug}`,
      };
    }
  }

  const page = PAGE_META.find((entry) =>
    matchPath({ path: entry.path, end: true }, pathname)
  );

  if (page) {
    return {
      title: page.title,
      description: page.description,
      canonical: `${SITE_ORIGIN}${
        page.canonicalPath || (page.path === '/' ? '/' : page.path)
      }`,
    };
  }

  // No page at this address (src/pages/NotFound.jsx)
  return {
    title: NOT_FOUND_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical: `${SITE_ORIGIN}${pathname}`,
  };
}

/** {title, description, canonical} for an address, with the pod's override applied. */
export function getPageMeta(pathname) {
  return withOverride(pathname, basePageMeta(pathname));
}
