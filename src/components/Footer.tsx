import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowRight, Check, AlertCircle, MessageCircle } from 'lucide-react';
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
    setTimeout(() => setSubscribed(false), 4000);
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Our Vision', to: '/about' },
    { label: 'Academics & Curriculum', to: '/academics' },
    { label: 'Admissions Guidelines', to: '/admissions' },
    { label: 'Campus Infrastructure', to: '/infrastructure' },
    { label: 'Student Activities', to: '/campus-life' },
    { label: 'News & Events', to: '/news' },
    { label: 'Careers at TSE', to: '/careers' },
    { label: 'Parents Portal Info', to: '/parents' },
  ];

  return (
    <footer className="bg-navy text-white pt-14 md:pt-16 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:pr-14 xl:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 md:mb-12">
          <div className="md:col-span-2 lg:col-span-5">
            <Link
              to="/"
              className="inline-block mb-5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="The School of Excellence Home"
            >
              <img
                src="/brand/tse-stacked.webp"
                alt="The School of Excellence"
                width={144}
                height={181}
                className="h-24 sm:h-28 w-auto object-contain"
              />
            </Link>
            <p className="text-white/70 text-sm mb-4 max-w-sm leading-relaxed">
              Nurturing character, academic brilliance, and creative minds from Playgroup to Grade 12 at our Cambridge International campus in Vasai West.
            </p>
            <p className="font-serif-display text-gold-light text-base">
              Where Potential Becomes Excellence
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-gold-light text-lg font-medium mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/70 hover:text-white transition-colors duration-150 inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-serif-display text-gold-light text-lg font-medium mb-4">
              Newsletter
            </h4>
            <p className="text-white/70 text-[13px] mb-4 leading-relaxed">
              Receive school event updates, admission reminders, and academic notices in your inbox.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mb-4">
              <div className="flex gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Your email address"
                  className={`flex-1 min-w-0 h-10 bg-navy-light border rounded-lg px-3.5 text-base sm:text-[13px] text-white placeholder-white/45 focus:outline-none transition-colors duration-150 ${
                    error ? 'border-rose-400 focus:border-rose-400' : 'border-white/15 focus:border-gold'
                  }`}
                />
                <button
                  type="submit"
                  className="h-10 w-10 shrink-0 rounded-lg bg-gold text-navy flex items-center justify-center hover:bg-gold-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Subscribe to newsletter"
                >
                  {subscribed ? <Check size={16} strokeWidth={1.5} /> : <ArrowRight size={16} strokeWidth={1.5} />}
                </button>
              </div>
              {error && (
                <p role="alert" className="text-xs text-rose-300 flex items-center gap-1.5 mt-2">
                  <AlertCircle size={14} strokeWidth={1.5} className="shrink-0" />
                  <span>{error}</span>
                </p>
              )}
              {subscribed && (
                <p role="status" className="text-xs text-emerald-300 mt-2">
                  Subscribed. You will receive our next school circular.
                </p>
              )}
            </form>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-gold/50 transition-colors duration-150 text-xs font-medium"
              >
                <MessageCircle size={15} strokeWidth={1.5} />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href="mailto:admissions@schoolofexcellence.edu"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-gold/50 transition-colors duration-150 text-xs font-medium"
              >
                <Mail size={15} strokeWidth={1.5} />
                <span>Email Admissions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-t border-b border-white/10 text-[13px] text-white/80 mb-6">
          <div className="flex items-start gap-3">
            <MapPin size={16} strokeWidth={1.5} className="text-gold-light shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Campus Location</p>
              <p className="text-white/65 mt-0.5">Vasai West, Palghar, Maharashtra</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={16} strokeWidth={1.5} className="text-gold-light shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Admissions Helpline</p>
              <p className="text-white/65 mt-0.5 tabular-nums">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={16} strokeWidth={1.5} className="text-gold-light shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Admissions Office</p>
              <p className="text-white/65 mt-0.5 break-all">admissions@schoolofexcellence.edu</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={16} strokeWidth={1.5} className="text-gold-light shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Office Hours</p>
              <p className="text-white/65 mt-0.5">Mon – Sat, 8:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55 text-center sm:text-left">
          <p>&copy; {currentYear} The School of Excellence. All rights reserved.</p>
          <p>Cambridge International (IGCSE) Pathway · Vasai West</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
