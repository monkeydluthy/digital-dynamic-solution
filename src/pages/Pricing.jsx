import { Link } from 'react-router-dom';
import PricingServiceCard from '../components/PricingServiceCard';
import PricingTermsStrip from '../components/PricingTermsStrip';
import PricingFaq from '../components/PricingFaq';
import PricingCta from '../components/PricingCta';
import JsonLd from '../components/JsonLd';
import { SERVICES, HUB_FAQS, PHONE, SITE_ORIGIN, TERMS } from '../data/pricing';

function Pricing() {
  const offerSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: HUB_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      ...SERVICES.map((service) => ({
        '@type': 'Offer',
        name: service.name,
        price: String(service.price),
        priceCurrency: 'USD',
        url: `${SITE_ORIGIN}/pricing`,
        ...(service.unit === '/mo'
          ? {
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: String(service.price),
                priceCurrency: 'USD',
                unitText: 'MONTH',
              },
            }
          : {}),
      })),
    ],
  };

  return (
    <div className="min-h-screen">
      <JsonLd data={offerSchema} id="pricing-hub-jsonld" />

      <div className="bg-ink py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-primary-900 to-primary-800 opacity-90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500/20 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Pricing
          </h1>
          <p className="text-lg md:text-xl text-primary-400 mb-6 font-medium leading-relaxed">
            Straight prices for the work local service businesses ask us for
            most. Every job is scoped to what your business needs, so these are
            starting prices. Monthly work is month to month.
          </p>
          <p className="text-white/80 leading-relaxed">
            Not sure what fits? Call us and we&apos;ll tell you honestly.{' '}
            <a
              href={`tel:${PHONE.tel}`}
              data-location="pricing_hub"
              className="text-primary-400 font-semibold hover:text-primary-300"
            >
              {PHONE.display}
            </a>
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-b from-white to-mint py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {SERVICES.map((service) => (
              <PricingServiceCard key={service.slug} service={service} heading="h2" />
            ))}
          </div>
          <p className="text-center text-body mt-8">
            <span className="font-semibold text-ink">
              Custom apps and trackers:
            </span>{' '}
            quoted per project.{' '}
            <Link
              to="/app-development"
              className="text-primary-600 font-semibold hover:text-primary-500"
            >
              Custom App Development →
            </Link>
          </p>
        </div>
      </div>

      <PricingTermsStrip />

      <section className="bg-white py-14 border-y border-primary-100">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
            Why we publish our prices.
          </h2>
          <p className="text-body text-lg leading-relaxed">
            Most agencies hide pricing behind a sales call. We&apos;d rather you
            know exactly what you&apos;re paying and what you get before you ever
            pick up the phone.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-b from-mint to-white py-16">
        <div className="container mx-auto px-4">
          <PricingFaq items={HUB_FAQS} />
          <p className="text-center text-sm text-muted mt-6 max-w-2xl mx-auto">
            {TERMS.promise}
          </p>
        </div>
      </section>

      <PricingCta />
    </div>
  );
}

export default Pricing;
