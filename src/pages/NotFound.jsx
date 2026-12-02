import React from 'react';
import { Link } from 'react-router-dom';

// Shown for any address that has no page. The server answers these with a 404 status
// (the last line of public/_redirects) and the empty shell; this fills the middle.
function NotFound() {
  return (
    <div className="min-h-screen bg-mint flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-3xl font-bold text-ink mb-4">Page not found</h1>
        <p className="text-body mb-8">
          That address doesn&rsquo;t lead anywhere on our site. The page may
          have moved, or the link may have a typo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-teal">
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-block px-8 py-3 rounded-lg border-2 border-primary-500 text-primary-600 font-semibold hover:bg-white transition-colors"
          >
            See Our Services
          </Link>
        </div>
        <p className="text-body mt-8">
          Looking for something specific?{' '}
          <Link to="/contact" className="text-primary-600 font-semibold hover:underline">
            Get in touch
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export default NotFound;
