import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { stopLenis, startLenis } from '../utils/scroll';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Track scroll position for subtle frosted elevation
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    if (isOpen) setIsOpen(false);
  }

  // Lock background Lenis scroll and listen for Escape while mobile drawer is open
  useEffect(() => {
    if (!isOpen) {
      startLenis();
      return;
    }
    stopLenis();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      startLenis();
    };
  }, [isOpen]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Home2', path: '/home2' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Campus Life', path: '/campus-life' },
    { name: 'Mascot', path: '/mascot' },
    { name: 'Parents', path: '/parents' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        isScrolled
          ? 'bg-navy/95 backdrop-blur-md border-b-gold/25 shadow-[0_8px_24px_rgb(var(--navy-rgb)/0.22)]'
          : 'bg-navy border-b-white/10'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="w-full px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between h-[72px] lg:h-[72px] xl:h-20 [@media(max-height:660px)]:h-16 gap-3 xl:gap-6 transition-[height] duration-300 ease-smooth motion-reduce:transition-none">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center py-1 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="The School of Excellence Home"
          >
            <img
              src="/TSE-Transparent-Logos/TSE-Tagline.png"
              alt="The School of Excellence — Think, Create, Lead"
              className="h-[56px] sm:h-[58px] lg:h-[52px] xl:h-[64px] [@media(max-height:660px)]:h-[48px] w-auto object-contain origin-left transition-[height,transform,opacity] duration-300 ease-smooth hover:opacity-90 motion-reduce:transition-none"
            />
          </Link>

          {/* Desktop Navigation (fits cleanly from 1024px Nest Hub up to 4K) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 min-w-0">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative h-9 xl:h-10 px-2 xl:px-3 inline-flex items-center text-xs xl:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md after:content-[''] after:absolute after:left-2 after:right-2 xl:after:left-3 xl:after:right-3 after:bottom-1.5 after:h-[1.5px] after:rounded-full after:transition-transform after:duration-200 after:ease-smooth after:origin-left ${
                    isActive
                      ? 'text-gold after:bg-gold after:scale-x-100'
                      : 'text-white/80 hover:text-white after:bg-gold/60 after:scale-x-0 hover:after:scale-x-100'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <span className="h-4 w-px bg-white/15 mx-1.5 xl:mx-2 shrink-0" aria-hidden="true" />

            <Link
              to="/contact"
              className="h-9 px-3 xl:px-4 inline-flex items-center bg-gold text-navy font-medium text-xs xl:text-[13px] rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-gold/90 active:scale-[0.98] transition-[background-color,transform] duration-150 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile & Tablet Menu Toggle (< 1024px) */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white hover:border-gold/50 hover:text-gold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            data-lenis-prevent
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-navy-dark/95 backdrop-blur-md border-t border-gold/20 overflow-y-auto max-h-[calc(100dvh-64px)]"
          >
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between h-11 px-3.5 text-sm font-medium rounded-lg border-l-2 transition-colors duration-150 ${
                          isActive
                            ? 'text-gold bg-white/[0.08] border-l-gold'
                            : 'text-white/80 hover:text-white hover:bg-white/[0.05] border-l-transparent'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={15} strokeWidth={1.5} className="opacity-50" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-white/10 space-y-3">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center h-11 px-4 text-sm font-medium rounded-lg bg-gold text-navy hover:bg-gold/90 transition-colors duration-150"
                >
                  Contact Us
                </Link>
                <div className="flex items-center justify-between text-xs text-white/65 px-1 pb-2">
                  <span>Vasai West Campus</span>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-1.5 text-gold tabular-nums hover:text-white transition-colors duration-150"
                  >
                    <Phone size={12} strokeWidth={1.5} />
                    <span>+91 98765 43210</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
