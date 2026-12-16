import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}

/**
 * Standardized editorial header + accessible breadcrumb for all inner pages.
 */
const PageHeader: React.FC<PageHeaderProps> = ({ breadcrumb, eyebrow, title, subtitle }) => {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="bg-cream border-b border-bordercream py-3 px-4 md:px-8 text-xs text-muted"
      >
        <div className="max-w-5xl mx-auto flex items-center gap-1.5">
          <Link to="/" className="text-teal hover:text-teal-dark hover:underline font-medium transition-colors">
            Home
          </Link>
          <ChevronRight size={13} className="text-muted/70 shrink-0" aria-hidden="true" />
          <span className="text-navy font-medium" aria-current="page">
            {breadcrumb}
          </span>
        </div>
      </nav>

      <section className="relative bg-navy text-white py-16 md:py-20 px-4 md:px-8 text-center overflow-hidden border-b border-gold/20">
        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-semibold text-gold-light uppercase tracking-widest block">
            {eyebrow}
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-white/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
      </section>
    </>
  );
};

export default PageHeader;
