import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import AdmissionModal from './AdmissionModal';
import RightActionTabs from './RightActionTabs';
import {
  initLenis,
  destroyLenis,
  scrollToTop,
  scrollToTarget,
  prefersReducedMotion,
} from '../utils/scroll';

const PAGE_EASE = [0.22, 1, 0.36, 1] as const;

const Layout: React.FC = () => {
  const location = useLocation();
  const prevPathnameRef = useRef<string>(location.pathname);
  const reducedMotion = prefersReducedMotion();

  // Initialize Lenis smooth scrolling globally and handle anchor links
  useEffect(() => {
    initLenis();

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const id = href.slice(1);
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        scrollToTarget(element, -80);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      destroyLenis();
    };
  }, []);

  // Reset scroll synchronously before paint on pathname changes so there is zero flash or jump
  useLayoutEffect(() => {
    if (prevPathnameRef.current !== location.pathname) {
      prevPathnameRef.current = location.pathname;
      scrollToTop(true);
    }
  }, [location.pathname]);

  // Refresh ScrollTrigger cleanly after route content paints
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(id);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      <Navbar />

      <main id="main-content" className="flex-grow">
        <motion.div
          key={location.pathname}
          initial={reducedMotion ? false : { opacity: 0.9, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.34,
            ease: PAGE_EASE,
          }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />

      <AdmissionModal />

      <RightActionTabs />
    </div>
  );
};

export default Layout;
