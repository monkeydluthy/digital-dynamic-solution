import { Link } from 'react-router-dom';
import { formatPrice } from '../data/pricing';

function Lines({ lines }) {
  return (
    <ul className="space-y-3">
      {lines.map((line) => (
        <li key={line} className="flex items-start gap-3">
          <span className="text-primary-500 font-bold mt-0.5" aria-hidden="true">
            ✓
          </span>
          <span className="text-ink text-sm font-medium leading-snug">
            {line}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One service with its price. `compact` is the short card the home page shows.
 *  `heading` is the card title's level: h3 under a section heading, h2 where the
 *  cards come straight after the page's h1 (the pricing page). */
function PricingServiceCard({
  service,
  compact = false,
  className = '',
  heading: Heading = 'h3',
}) {
  return (
    <div
      className={`relative flex flex-col h-full rounded-xl bg-white p-6 md:p-8 border ${
        service.popular
          ? 'border-2 border-primary-500 shadow-lg'
          : 'border-primary-100 shadow-sm'
      } ${className}`}
    >
      <div className="mb-4">
        <Heading className="text-2xl font-bold text-ink">{service.name}</Heading>
        <p className="mt-3 flex items-baseline gap-1">
          {service.from && (
            <span className="text-muted font-medium">from</span>
          )}
          <span className="text-4xl font-bold text-ink tracking-tight">
            {formatPrice(service.price)}
          </span>
          {service.unit && (
            <span className="text-muted font-medium">{service.unit}</span>
          )}
        </p>
      </div>

      <div className="border-t border-primary-100 my-4" />

      {compact ? (
        <Lines lines={service.compactLines || service.lines} />
      ) : (
        <div className="space-y-6 flex-grow">
          {service.lines && <Lines lines={service.lines} />}
          {(service.groups || []).map((group) => (
            <div key={group.heading}>
              <p className="text-ink font-bold text-sm mb-3">{group.heading}</p>
              <Lines lines={group.lines} />
            </div>
          ))}
          {(service.notes || []).map((note) => (
            <p key={note} className="text-body text-sm leading-relaxed">
              {note}
            </p>
          ))}
        </div>
      )}

      {!compact && service.link && (
        <Link
          to={service.link.to}
          data-cta={`pricing_${service.slug}`}
          className="mt-6 text-primary-600 font-semibold text-sm hover:text-primary-500"
        >
          {service.link.text}
        </Link>
      )}
    </div>
  );
}

export default PricingServiceCard;
