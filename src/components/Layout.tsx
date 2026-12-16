import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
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

gsap.registerPlugin(ScrollTrigger);

const Layout: React.FC = () => {
  const location = useLocation();
  const mainRef = useRef<HTMLDivElement | null>(null);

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
        scrollToTarget(element, -88);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      destroyLenis();
    };
  }, []);

  // Scroll to top via Lenis and trigger crisp GSAP page entrance on route change
  useEffect(() => {
    if (!location.hash) {
      scrollToTop(true);
    }

    const container = mainRef.current;
    if (container && !prefersReducedMotion()) {
      gsap.fromTo(
        container,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => window.clearTimeout(id);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex flex-col min-h-screen bg-offwhite">
      <Navbar />

      <main id="main-content" className="flex-grow">
        <div ref={mainRef}>
          <Outlet />
        </div>
      </main>

      <Footer />

      <AdmissionModal />

      <RightActionTabs />
    </div>
  );
};

export default Layout;
