import { Link } from 'react-router-dom';
import JsonLd from '../components/JsonLd';
import PricingCta from '../components/PricingCta';
import { PHONE, MONTHLY_PROGRAM, formatPrice } from '../data/pricing';
import {
  LUTZ_FAQS,
  LUTZ_FIXES,
  LUTZ_INTRO,
  LUTZ_LOCAL,
  LUTZ_MEASURE,
  LUTZ_PROOF,
  buildLutzJsonLd,
} from '../data/lutzPage';

const linkClass = 'text-primary-600 font-semibold hover:text-primary-500';

function LutzSeo() {
  return (
    <div className="min-h-screen">
      <JsonLd data={buildLutzJsonLd()} id="lutz-seo-jsonld" />

      <section className="bg-ink py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-primary-900 to-primary-800 opacity-90"></div>
        <div className="container mx-auto px-4 relative max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-8">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-primary-400">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link to="/services/seo" className="hover:text-primary-400">
                  SEO
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li className="text-white font-medium">Lutz</li>
            </ol>
          </nav>

          <div className="text-center">
            <p className="text-primary-400 font-semibold uppercase tracking-wide text-sm mb-3">
              Lutz, FL
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 text-white tracking-tight leading-tight">
              SEO for Lutz businesses
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed max-w-2xl mx-auto">
              A Lutz SEO company for the local service businesses that live on
              calls from nearby customers.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                data-cta="lutz_contact_top"
                className="btn-teal text-lg !px-8 !py-4"
              >
                Get a free quote
              </Link>
              <a
                href={`tel:${PHONE.tel}`}
                data-location="lutz_seo"
                className="btn-teal-outline text-lg !px-8 !py-4"
              >
                Call or text {PHONE.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            Lutz is harder to rank in than it looks
          </h2>
          {LUTZ_INTRO.map((text) => (
            <p key={text} className="text-body text-lg leading-relaxed mb-5">
              {text}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-mint py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            We&apos;re a Lutz business too
          </h2>
          {LUTZ_LOCAL.map((text) => (
            <p key={text} className="text-body text-lg leading-relaxed mb-5">
              {text}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8 text-center">
            What we fix first
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LUTZ_FIXES.map((item) => (
              <div
                key={item.title}
                className="bg-card rounded-xl p-6 md:p-8 border border-primary-100"
              >
                <h3 className="text-lg font-bold text-ink mb-3">{item.title}</h3>
                <p className="text-body leading-relaxed">{item.body}</p>
                {item.to ? (
                  <p className="mt-3">
                    <Link to={item.to} className={linkClass}>
                      {item.linkText} →
                    </Link>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            How we measure it
          </h2>
          {LUTZ_MEASURE.map((text) => (
            <p key={text} className="text-body text-lg leading-relaxed mb-5">
              {text}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            {LUTZ_PROOF.heading}
          </h2>
          <p className="text-body text-lg leading-relaxed mb-5">
            {LUTZ_PROOF.body}
          </p>
          <p>
            <Link to={LUTZ_PROOF.to} className={linkClass}>
              {LUTZ_PROOF.linkText} →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-mint py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            What it costs
          </h2>
          <p className="text-body text-lg leading-relaxed mb-5">
            Our monthly program starts at {formatPrice(MONTHLY_PROGRAM.price)} a
            month. No long contract.
          </p>
          <p>
            <Link to="/pricing" className={linkClass}>
              See all pricing →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8">
            Questions Lutz owners ask
          </h2>
          <dl className="space-y-6">
            {LUTZ_FAQS.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-bold text-ink mb-2">
                  {faq.question}
                </dt>
                <dd className="text-body text-lg leading-relaxed">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-body text-lg leading-relaxed mt-10">
            More on how the work is done:{' '}
            <Link to="/services/seo" className={linkClass}>
              search engine optimization for Tampa Bay businesses
            </Link>
            .
          </p>
        </div>
      </section>

      <PricingCta
        heading="Ready to show up when Lutz searches?"
        subhead="Call or text, or tell us what you need and we'll say what the work involves."
      />
    </div>
  );
}

export default LutzSeo;
