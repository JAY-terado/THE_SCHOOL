import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowRight, Check, AlertCircle } from 'lucide-react';
import { validateEmail } from '../utils/validation';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4500);
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Our Vision', to: '/about' },
    { label: 'Academics & Curriculum', to: '/academics' },
    { label: 'Admissions Guidelines', to: '/admissions' },
    { label: 'Campus Infrastructure', to: '/infrastructure' },
    { label: 'Campus Life & Clubs', to: '/campus-life' },
    { label: 'News & Events', to: '/news' },
    { label: 'Careers at TSE', to: '/careers' },
    { label: 'Parents Information', to: '/parents' },
  ];

  const socialLinks = [
    { label: 'Facebook', code: 'FB' },
    { label: 'Instagram', code: 'IG' },
    { label: 'YouTube', code: 'YT' },
    { label: 'WhatsApp', code: 'WA', href: 'https://wa.me/919876543210' },
  ];

  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t border-gold/20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-block mb-6 rounded-control"
              aria-label="The School of Excellence Home"
            >
              <img
                src="/Artboard%204100.png"
                alt="The School of Excellence"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain"
              />
            </Link>
            <p className="text-white/75 text-sm mb-5 max-w-sm leading-relaxed">
              Nurturing character, academic distinction, and creative courage from Playgroup to Grade 12. Providing a sanctuary where every child's potential becomes excellence.
            </p>
            <p className="font-serif italic text-gold-light text-sm">
              "Where Potential Becomes Excellence"
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-gold-light text-base font-semibold mb-4 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/75 hover:text-gold-light transition-colors duration-150 inline-block py-0.5 rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social Column */}
          <div className="md:col-span-4">
            <h4 className="font-serif text-gold-light text-base font-semibold mb-4 tracking-wide">
              Newsletter
            </h4>
            <p className="text-white/75 text-xs mb-4 leading-relaxed">
              Receive school event updates, admission reminders, and campus dispatches directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="relative mb-3">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'footer-newsletter-error' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@example.com"
                className={`w-full bg-navy-light border rounded-control px-4 py-2.5 text-xs text-white placeholder-white/50 focus:outline-none pr-12 transition-colors duration-150 ${
                  error
                    ? 'border-rose-400 focus:border-rose-400'
                    : 'border-white/20 focus:border-gold'
                }`}
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-gold text-navy px-3 rounded-[4px] flex items-center justify-center hover:bg-gold-light transition-colors duration-150 cursor-pointer"
                aria-label="Subscribe to newsletter"
              >
                {subscribed ? (
                  <Check size={14} className="text-navy" aria-hidden="true" />
                ) : (
                  <ArrowRight size={14} aria-hidden="true" />
                )}
              </button>
            </form>

            <div aria-live="polite" className="min-h-[20px] mb-4">
              {error && (
                <p
                  id="footer-newsletter-error"
                  role="alert"
                  className="text-xs text-rose-300 flex items-center gap-1.5"
                >
                  <AlertCircle size={13} className="shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}
              {subscribed && !error && (
                <p className="text-xs text-emerald-300">
                  Subscription confirmed. Thank you for joining us.
                </p>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((soc) =>
                soc.href ? (
                  <a
                    key={soc.code}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.label}
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:text-gold-light hover:border-gold transition-colors duration-150 text-xs font-medium"
                  >
                    {soc.code}
                  </a>
                ) : (
                  <Link
                    key={soc.code}
                    to="/contact"
                    aria-label={`${soc.label} via Contact`}
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/75 hover:text-gold-light hover:border-gold transition-colors duration-150 text-xs font-medium"
                  >
                    {soc.code}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Contact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-t border-b border-white/15 text-xs mb-6">
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Main Campus</p>
              <p className="text-white/75 mt-1 leading-relaxed">
                RAJHANS DREAMS EMERALD TOPAZ, behind Bishop House, Suyog Nagar, Vasai West, Vasai-Virar, Maharashtra 401202
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={16} className="text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">General Enquiries</p>
              <p className="text-white/75 mt-1 tabular-figures">+1 (555) 987-6543</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={16} className="text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Admissions Office</p>
              <a
                href="mailto:admissions@schoolofexcellence.edu"
                className="text-white/75 hover:text-gold-light transition-colors mt-1 inline-block"
              >
                admissions@schoolofexcellence.edu
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={16} className="text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Office Hours</p>
              <p className="text-white/75 mt-1">Mon – Sat, 8:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>&copy; {currentYear} The School of Excellence. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/admissions#faq" className="hover:text-white transition-colors">
              Admissions Policy
            </Link>
            <Link to="/parents" className="hover:text-white transition-colors">
              Parent Charter
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Campus Directory
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
