// Public pricing: "from" prices by service (Anthony, Dec 23-24, 2026).
// The Starter, Growth and Pro plans are retired; their three addresses
// redirect to /pricing (public/_redirects). Every price and line here is one
// he approved; change one only on his word.
export const SERVICES = [
  {
    slug: 'websites',
    name: 'Websites',
    price: 750,
    from: true,
    unit: '',
    link: { to: '/services/web-design', text: 'How we build websites →' },
    lines: [
      'A mobile-first, secure website of up to 7 pages',
      'Home, a page for each main service, your service area, About, Reviews and Contact',
      'Click-to-call and a request-service form',
      'Page titles and descriptions written for each page',
      'Half to start, half at launch',
    ],
    compactLines: [
      'A mobile-first, secure website of up to 7 pages',
      'Half to start, half at launch',
    ],
  },
  {
    slug: 'monthly-program',
    name: 'Monthly Program',
    price: 400,
    from: true,
    unit: '/mo',
    popular: true,
    groups: [
      {
        heading: 'Local SEO, included every month:',
        lines: [
          'Your Google Business Profile kept current: posts, photos and services',
          'A reply to every Google review',
          'Your Google and Maps rankings tracked every week for your main services',
          'A monthly report of calls, clicks and reviews',
        ],
      },
      {
        heading: 'Plus one of these, your choice:',
        lines: [
          'Regular social media posts, on the platforms that work best for your market',
          'A new service or city page on your website each month',
          'A blog post on your website every week',
        ],
      },
    ],
    notes: [
      'The page and blog options are for websites we built.',
      'Add a second one for $150 a month.',
    ],
    compactLines: [
      'Your Google Business Profile kept current: posts, photos and services',
      'A reply to every Google review',
      'Your Google and Maps rankings tracked every week for your main services',
    ],
  },
  {
    slug: 'site-care',
    name: 'Site care',
    price: 50,
    from: false,
    unit: '/mo',
    lines: [
      'Hosting and upkeep for a website we built',
      'Included at no charge while a Monthly Program runs',
    ],
  },
  {
    slug: 'google-ads',
    name: 'Google Ads management',
    price: 200,
    from: false,
    unit: '/mo',
    lines: [
      '$150 one-time setup, then $200 a month to manage up to $750 a month in ad spend',
      'You pay Google directly for the ads',
      'Bigger budget? Ask us for a quote.',
    ],
    compactLines: [
      '$150 one-time setup, then $200 a month to manage up to $750 a month in ad spend',
      'You pay Google directly for the ads',
    ],
  },
];

export const MONTHLY_PROGRAM = SERVICES.find(
  (service) => service.slug === 'monthly-program'
);

// The three cards the home page shows.
export const HOME_SERVICE_SLUGS = ['websites', 'monthly-program', 'google-ads'];

// The three plan pages that now redirect to /pricing.
export const RETIRED_PLAN_PATHS = [
  '/pricing/starter',
  '/pricing/growth',
  '/pricing/pro',
];

export const TERMS = {
  contract: 'Month to month. Cancel any time.',
  payment:
    'Pay half on the 1st and half on the 15th, or the whole month on the 1st.',
  custom: 'Custom apps and trackers are quoted per project.',
  promise:
    'We do not promise search rankings or a set number of calls. Local results build over months.',
};

export const PHONE = {
  display: '813.997.0321',
  tel: '+18139970321',
  schema: '+1-813-997-0321',
};

export const SOCIAL_PROFILES = {
  facebook: 'https://www.facebook.com/digdysol/',
  linkedin: 'https://www.linkedin.com/company/digital-dynamic-solution-llc',
};

export const SITE_ORIGIN = 'https://digitaldynamicsolution.com';

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

export const HUB_FAQS = [
  {
    question: 'Is there a contract?',
    answer:
      "No. Monthly work is month to month. Stay because it's working, not because you signed something.",
  },
  {
    question: 'How do I pay?',
    answer:
      'Websites are half to start and half at launch. A Monthly Program is half on the 1st and half on the 15th, or the whole month on the 1st.',
  },
  {
    question: 'Can I start with just a website?',
    answer:
      'Yes. Take the website, the Monthly Program, or both, and add the other later.',
  },
  {
    question: 'What is Nexus?',
    answer:
      "Our in-house platform for scheduling, local Facebook group distribution, and competitor tracking. It's how we deliver more consistency than a freelancer can.",
  },
  {
    question: 'Do you only work in Tampa Bay?',
    answer:
      "We're based in Tampa and work with businesses nationally. One of our clients is a contractor in Connecticut.",
  },
  {
    question: 'What about custom software?',
    answer: 'Quoted per project. See Custom App Development.',
  },
];

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}
