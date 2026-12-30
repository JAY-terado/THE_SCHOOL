import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionEyebrow from '../components/SectionEyebrow';
import MascotCompanion from '../components/MascotCompanion';

const NotFound: React.FC = () => {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-ivory">
      <div className="max-w-xl mx-auto text-center space-y-5">
        <MascotCompanion id="exploring" size="lg" animate="pop" />
        <SectionEyebrow className="justify-center">Page Not Found · 404</SectionEyebrow>
        <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-medium text-navy leading-tight">
          This page could not be found
        </h1>
        <p className="text-muted text-sm md:text-base leading-relaxed">
          The page you are looking for may have moved or is no longer available. Return to our home page or explore admissions and academics.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 bg-navy text-white font-medium text-sm px-6 rounded-lg hover:bg-navy/90 transition-colors duration-150"
          >
            <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/admissions"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 bg-white border border-bordercream text-navy font-medium text-sm px-6 rounded-lg hover:border-navy/40 hover:bg-cream transition-colors duration-150"
          >
            Explore Admissions
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
