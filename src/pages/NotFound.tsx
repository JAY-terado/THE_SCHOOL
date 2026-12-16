import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 bg-offwhite">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <span className="text-xs font-semibold text-gold-ink uppercase tracking-widest block">
          Page Not Found · 404
        </span>
        <h1 className="font-serif-display text-4xl md:text-5xl font-bold text-navy leading-tight">
          This page could not be found
        </h1>
        <p className="text-muted text-sm md:text-base leading-relaxed">
          The page you are looking for may have moved or is no longer available. Return to our home page or explore admissions and academics.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-navy text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-control hover:bg-navy-dark transition-colors duration-200"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/admissions"
            className="inline-flex items-center justify-center border border-navy text-navy font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-control hover:bg-navy hover:text-white transition-colors duration-200"
          >
            Explore Admissions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
