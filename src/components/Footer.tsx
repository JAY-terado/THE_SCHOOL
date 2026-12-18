import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const linkColumns = [
    {
      heading: 'School',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Academics', to: '/academics' },
        { label: 'Facilities', to: '/infrastructure' },
        { label: 'Campus Life', to: '/campus-life' },
      ],
    },
    {
      heading: 'Admissions',
      links: [
        { label: 'How to Apply', to: '/admissions' },
        { label: 'FAQs', to: '/admissions#faq' },
      ],
    },
    {
      heading: 'Community',
      links: [
        { label: 'Parents', to: '/parents' },
        { label: 'Contact', to: '/contact' },
      ],
    },
  ];

  const socials = [
    { label: 'Facebook', href: 'https://www.facebook.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'YouTube', href: 'https://www.youtube.com' },
  ];

  return (
    <footer className="bg-navy text-white pt-12 sm:pt-14 md:pt-16 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-8 px-4 sm:px-6 md:pr-14 xl:px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="The School of Excellence Home"
            >
              <img
                src="/brand/tse-horizontal.webp"
                alt="The School of Excellence"
                width={254}
                height={101}
                className="h-12 sm:h-14 w-auto object-contain transition-opacity duration-150 hover:opacity-90"
              />
            </Link>

            <p className="font-serif-display italic text-gold text-[15px]">
              Where Potential Becomes Excellence
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-5 text-[13px]">
              {socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/65 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-4 sm:gap-6">
            {linkColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold mb-4">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5 text-[13px]">
                  {col.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-white/70 hover:text-white transition-colors duration-150 inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Get in Touch Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold mb-4">
              Get in Touch
            </h4>

            <ul className="space-y-3 text-[13px] text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} strokeWidth={1.5} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>Vasai West, Palghar, Maharashtra</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} strokeWidth={1.5} className="text-gold shrink-0" aria-hidden="true" />
                <a href="tel:+919876543210" className="tabular-nums hover:text-white transition-colors duration-150">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} strokeWidth={1.5} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="mailto:admissions@schoolofexcellence.edu"
                  className="break-all hover:text-white transition-colors duration-150"
                >
                  admissions@schoolofexcellence.edu
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <MessageCircle size={15} strokeWidth={1.75} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 text-center text-xs text-white/55">
          <p>&copy; {currentYear} The School of Excellence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
