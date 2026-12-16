import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_EDITORIAL } from './ui/motionTokens';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Campus Life', path: '/campus-life' },
    { name: 'News', path: '/news' },
    { name: 'Careers', path: '/careers' },
    { name: 'Parents', path: '/parents' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-navy border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] md:h-[80px] gap-4">
          {/* Crest / Wordmark */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center py-2 shrink-0 rounded-control"
            aria-label="The School of Excellence Home"
          >
            <img
              src="/Artboard%204100.png"
              alt="The School of Excellence"
              className="h-12 sm:h-13 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (All routes visible from lg / 1024px upward) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-2 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium tracking-wide rounded-control transition-colors duration-150 whitespace-nowrap border-b-2 ${
                    isActive
                      ? 'text-gold-light border-gold font-semibold'
                      : 'text-white/80 border-transparent hover:text-white hover:bg-white/[0.04]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="ml-2 bg-gold text-navy font-semibold text-xs xl:text-[13px] px-4 py-2 rounded-control hover:bg-gold-light transition-colors duration-150 shrink-0 whitespace-nowrap"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-control text-white hover:text-gold-light hover:bg-white/[0.06] transition-colors duration-150"
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="lg:hidden bg-navy-light border-b border-gold/15 overflow-hidden"
          >
            <ul className="flex flex-col px-4 py-3 gap-1">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block py-3 px-4 text-sm font-medium rounded-control transition-colors duration-150 ${
                        isActive
                          ? 'text-gold-light bg-white/[0.08] font-semibold'
                          : 'text-white/85 hover:text-white hover:bg-white/[0.05]'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10 mt-1">
                <NavLink
                  to="/contact"
                  onClick={closeMenu}
                  className="block py-3 px-4 text-sm font-semibold text-center bg-gold text-navy rounded-control hover:bg-gold-light transition-colors duration-150"
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
