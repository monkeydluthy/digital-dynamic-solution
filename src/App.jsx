import React from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import GaEvents from './components/GaEvents';
import PageTitle from './components/PageTitle';

// Pages
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

// Service Pages
import WebDesign from './pages/WebDesign';
import Consulting from './pages/Consulting';
import SocialMedia from './pages/SocialMedia';
import SEO from './pages/SEO';
import LutzSeo from './pages/LutzSeo';
import GoogleBusinessProfile from './pages/GoogleBusinessProfile';
import WebsiteMaintenance from './pages/WebsiteMaintenance';
import CaseStudy from './pages/CaseStudy';
import Nexus from './pages/Nexus';
import NightSync from './pages/NightSync';
import Pricing from './pages/Pricing';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <ScrollToTop />
      <GaEvents />
      <PageTitle />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          {/* The three plan pages are retired; public/_redirects sends them here too */}
          <Route path="/pricing/:slug" element={<Navigate to="/pricing" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/nexus" element={<Nexus />} />
          <Route path="/nightsync" element={<NightSync />} />
          <Route path="/case-studies/:slug" element={<CaseStudy />} />

          {/* Service Routes */}
          <Route path="/services/web-design" element={<WebDesign />} />
          <Route
            path="/web-design"
            element={<Navigate to="/services/web-design" replace />}
          />
          <Route
            path="/web-design-seo"
            element={<Navigate to="/services/web-design" replace />}
          />
          <Route
            path="/internet-marketing"
            element={<Navigate to="/services/seo" replace />}
          />
          <Route
            path="/consulting"
            element={<Navigate to="/app-development" replace />}
          />
          <Route path="/app-development" element={<Consulting />} />
          <Route path="/social-media" element={<SocialMedia />} />
          <Route path="/services/seo" element={<SEO />} />
          <Route path="/lutz-seo" element={<LutzSeo />} />
          <Route
            path="/services/google-business-profile"
            element={<GoogleBusinessProfile />}
          />
          <Route
            path="/seo"
            element={<Navigate to="/services/seo" replace />}
          />
          <Route
            path="/logo-design"
            element={<Navigate to="/services/web-design" replace />}
          />
          <Route path="/website-maintenance" element={<WebsiteMaintenance />} />
          <Route
            path="/sm-maintenance"
            element={<Navigate to="/social-media" replace />}
          />
          <Route
            path="/content-creation"
            element={<Navigate to="/social-media" replace />}
          />

          {/* Anything else: the server sends these with a 404 status */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
