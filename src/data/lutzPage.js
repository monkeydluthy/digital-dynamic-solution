// The Lutz SEO page's words (Anthony approved the draft and the three facts
// under "We're a Lutz business too" on Dec 24, 2026). One page for one town,
// written around what is true of Lutz and of us there; it is not a template
// for other towns.
import { SITE_ORIGIN, ORGANIZATION_ID } from './pricing';

export const LUTZ_PATH = '/lutz-seo';

export const LUTZ_TITLE = 'SEO Company in Lutz, FL | Digital Dynamic Solution';

export const LUTZ_DESCRIPTION =
  'A Lutz SEO company for local service businesses: Google Business Profile, service pages, reviews and a plain-English monthly report. We are based in Lutz.';

export const LUTZ_CANONICAL = `${SITE_ORIGIN}${LUTZ_PATH}`;

export const LUTZ_INTRO = [
  'Lutz has no city limits. It runs across two counties and four ZIP codes, from north Tampa up to State Road 54. Your customers do not all call it the same thing. Some search “Lutz”, some “Land O’ Lakes”, some “Wesley Chapel”, and plenty just type “near me” from a car on Dale Mabry or US 41.',
  'If your Google profile, your website and your listings do not agree on where you are and who you serve, Google has to guess. We make sure it does not have to.',
];

export const LUTZ_LOCAL = [
  'Digital Dynamic Solution’s business address is in Lutz. We serve the whole Tampa Bay area, and this is home.',
  'That means we can meet in person. If you would rather go over your Google profile and your website across a table than on a call, say so and we will set it up.',
];

export const LUTZ_FIXES = [
  {
    title: 'Your Google Business Profile',
    body: 'The right categories, a service area that matches where you really work, and your town written the same way everywhere.',
    to: '/services/google-business-profile',
    linkText: 'What goes into Google Business Profile optimization',
  },
  {
    title: 'Your website',
    body: 'A page for each service you want calls for, written so both Google and a homeowner can tell what you do and where.',
  },
  {
    title: 'Your reviews',
    body: 'A simple way to ask after every finished job, and a reply to every review.',
  },
  {
    title: 'Your listings',
    body: 'The same name, address and phone on the directories people still check.',
  },
];

export const LUTZ_MEASURE = [
  'We check where you show up on the map from 25 points across your area, not just from one spot. A business can be first on its own street and invisible two miles away.',
  'You get a one-page report each month in plain English: calls, map views, searches, what we did, and what is next. A number we could not measure is shown as “not measured”, never as zero.',
];

export const LUTZ_PROOF = {
  heading: 'Proof from a town like yours',
  body: 'M&A Stump Grinding is in Thonotosassa, another unincorporated part of Hillsborough County. They started with no Google profile. They now have 57 Google reviews and ranked first on the map for “stump grinding thonotosassa”.',
  to: '/case-studies/ma-stump-grinding',
  linkText: 'Read the M&A Stump Grinding case study',
};

export const LUTZ_FAQS = [
  {
    question: 'My address says Lutz but I am in Pasco County. Does that matter?',
    answer:
      'It matters that it is consistent. We set your profile and site to the address the post office uses, and set your service area to the towns you actually drive to.',
  },
  {
    question: 'Do I need an office in Lutz to show up in Lutz?',
    answer:
      'If customers come to you, your address decides a lot. If you go to them, your service area and your reviews do more of the work.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Map results can start moving in roughly 4 to 8 weeks. Competitive search terms usually take 3 to 6 months.',
  },
  {
    question: 'Do you guarantee page one?',
    answer: 'No. Nobody can honestly guarantee that.',
  },
  {
    question: 'Can we meet in person?',
    answer:
      'Yes. Our business address is in Lutz, so meeting in person is easy to arrange.',
  },
];

export function buildLutzJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Local SEO in Lutz, FL',
        serviceType: 'Search Engine Optimization',
        url: LUTZ_CANONICAL,
        areaServed: ['Lutz, FL', "Land O' Lakes, FL", 'Wesley Chapel, FL', 'Tampa, FL'],
        provider: { '@id': ORGANIZATION_ID },
        description: LUTZ_DESCRIPTION,
      },
      {
        '@type': 'FAQPage',
        mainEntity: LUTZ_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}
