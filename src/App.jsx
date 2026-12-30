import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SEO from './components/SEO';
import Analytics from './components/Analytics';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Floaters from './components/Floaters';
import EnquiryModal from './components/EnquiryModal';
import HomePage from './pages/HomePage';
import { EnquiryContext } from './lib/enquiry';
import { ScrollTrigger, getLenis, startSmoothScroll } from './lib/motion';
import { endIntro } from './lib/intro';

// The home page is part of the first download; every other page is its own small file.
const load = {
  about: () => import('./pages/AboutPage'),
  blog: () => import('./pages/BlogPage'),
  article: () => import('./pages/BlogDetailPage'),
  contact: () => import('./pages/ContactPage'),
  industry: () => import('./pages/IndustryPage'),
  legal: () => import('./pages/LegalPage'),
  lost: () => import('./pages/NotFoundPage'),
  project: () => import('./pages/ProjectPage'),
  service: () => import('./pages/ServiceDetailPage'),
  services: () => import('./pages/ServicesPage'),
  work: () => import('./pages/WorkPage'),
};
const AboutPage = lazy(load.about);
const BlogPage = lazy(load.blog);
const BlogDetailPage = lazy(load.article);
const ContactPage = lazy(load.contact);
const IndustryPage = lazy(load.industry);
const LegalPage = lazy(load.legal);
const NotFoundPage = lazy(load.lost);
const ProjectPage = lazy(load.project);
const ServiceDetailPage = lazy(load.service);
const ServicesPage = lazy(load.services);
const WorkPage = lazy(load.work);

// Pages that no longer exist and where their old links lead. public/pricing.html does the same on the live server.
const moved = { '/pricing': '/contact' };

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Mounts together with a page and measures its scroll animations once everything is in place.
function Settle() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}

function Pages() {
  const { pathname } = useLocation();
  return (
    <Suspense fallback={<div className="page-wait" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<LegalPage page="privacy" />} />
        <Route path="/terms-and-conditions" element={<LegalPage page="terms" />} />
        {Object.entries(moved).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Settle key={pathname} />
    </Suspense>
  );
}

function Shell() {
  const [asking, setAsking] = useState(false);
  const enquiry = useMemo(() => ({ open: () => setAsking(true), close: () => setAsking(false) }), []);

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    endIntro().then(() => {
      if (!gone) {
        stop = startSmoothScroll();
        ScrollTrigger.refresh();
      }
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    // fetch the other pages in the background, so moving around the site feels instant
    const later = setTimeout(() => Object.values(load).forEach((page) => page()), 6000);
    return () => {
      gone = true;
      clearTimeout(later);
      stop();
    };
  }, []);

  return (
    <EnquiryContext.Provider value={enquiry}>
      <ScrollToTop />
      <SEO />
      <Analytics />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main className="page" id="main">
        <Pages />
      </main>
      <Footer />
      <Floaters />
      <EnquiryModal open={asking} onClose={enquiry.close} />
    </EnquiryContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
