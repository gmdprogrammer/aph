import React, { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { AREAS } from './data/areas';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { Footer } from './components/layout/Footer';
import { CookieBanner } from './components/layout/CookieBanner';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BoilerRepairsPage } from './pages/BoilerRepairsPage';
import { RatesPage } from './pages/RatesPage';
import { AreasPage } from './pages/AreasPage';
import { AreaDetailPage } from './pages/AreaDetailPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function getHashPath(): string {
  const h = window.location.hash.replace(/^#/, '');
  return h.startsWith('/') ? h : '/';
}

export default function App() {
  const [path, setPath] = useState<string>(getHashPath);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefillMessage, setPrefillMessage] = useState('');
  const [showCookie, setShowCookie] = useState(() => {
    try {
      return !localStorage.getItem('activeph_cookie_consent');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onHash = () => setPath(getHashPath());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (next: string) => {
    window.location.hash = next === '/' ? '' : next;
    setPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestQuote = (context: string) => {
    setPrefillMessage(context);
    if (path !== '/') {
      navigate('/contact-us');
    }
  };

  const handleCookieChoice = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem('activeph_cookie_consent', choice);
    } catch {
      // ignore storage errors
    }
    setShowCookie(false);
  };

  const renderPage = () => {
    if (path === '/') {
      return (
        <HomePage
          onNavigate={navigate}
          onRequestQuote={(ctx) => setPrefillMessage(ctx)}
          prefillMessage={prefillMessage}
        />
      );
    }
    if (path === '/about-us') return <AboutPage onNavigate={navigate} />;
    if (path === '/services') return <ServicesPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />;
    if (path === '/services/boiler-repairs') return <BoilerRepairsPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />;
    if (path === '/rates') return <RatesPage onRequestQuote={handleRequestQuote} />;
    if (path === '/areas-we-cover') return <AreasPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />;
    if (path.startsWith('/areas-we-cover/')) {
      const slug = path.replace('/areas-we-cover/', '');
      const matched = AREAS.find((a) => a.slug === slug);
      if (matched) return <AreaDetailPage area={matched} onNavigate={navigate} onRequestQuote={handleRequestQuote} />;
    }
    if (path === '/testimonials') return <TestimonialsPage onNavigate={navigate} />;
    if (path === '/faqs') return <FaqsPage onNavigate={navigate} />;
    if (path === '/contact-us') return <ContactPage prefillMessage={prefillMessage} />;
    if (path === '/privacy-policy') return <LegalPage type="privacy" />;
    if (path === '/cookie-policy') return <LegalPage type="cookies" />;
    if (path === '/terms-and-conditions') return <LegalPage type="terms" />;
    return (
      <HomePage
        onNavigate={navigate}
        onRequestQuote={(ctx) => setPrefillMessage(ctx)}
        prefillMessage={prefillMessage}
      />
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#040B14] text-[#F8FAFC]">
        <ScrollProgress />
        <Navbar
          currentPath={path}
          onNavigate={navigate}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <MobileDrawer
          open={mobileOpen}
          currentPath={path}
          onClose={() => setMobileOpen(false)}
          onNavigate={navigate}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigate}
          onOpenCookiePrefs={() => setShowCookie(true)}
        />

        <CookieBanner
          visible={showCookie}
          onChoice={handleCookieChoice}
          onOpenPolicy={() => navigate('/cookie-policy')}
        />

        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
