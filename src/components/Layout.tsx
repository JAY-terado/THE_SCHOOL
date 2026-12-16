import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import AdmissionModal from './AdmissionModal';
import RightActionTabs from './RightActionTabs';
import { EASE_EDITORIAL } from './ui/motionTokens';

const Layout: React.FC = () => {
  const location = useLocation();

  // Reset scroll position smoothly on route change unless navigating to a hash anchor
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex flex-col min-h-screen bg-offwhite text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-gold focus:text-navy focus:font-semibold focus:text-xs focus:px-4 focus:py-2.5 focus:rounded-control focus:shadow-elevated"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* 20-Second / Event-Triggered Admission Enquiry Modal */}
      <AdmissionModal />

      {/* Floating Right-Edge Action Tabs */}
      <RightActionTabs />
    </div>
  );
};

export default Layout;
