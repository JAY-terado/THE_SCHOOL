import React from 'react';
import { Link } from 'react-router-dom';

export interface CTAAction {
  label: string;
  to: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  isAnchor?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export interface CTABandProps {
  title: string;
  description: string;
  actions: CTAAction[];
}

/**
 * Unified gold-accent CTA band closing sections with crisp high-contrast ink.
 */
const CTABand: React.FC<CTABandProps> = ({ title, description, actions }) => {
  const getVariantClasses = (variant: CTAAction['variant'] = 'primary') => {
    switch (variant) {
      case 'primary':
        return 'bg-navy text-white border border-navy hover:bg-navy-dark shadow-card';
      case 'secondary':
        return 'border border-navy text-navy bg-transparent hover:bg-navy hover:text-white';
      case 'ghost':
        return 'border border-navy/40 text-navy bg-white/30 hover:bg-white/60 hover:border-navy';
    }
  };

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-gold to-gold-light text-navy border-t border-gold-dark/20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center md:text-left space-y-2.5">
          <h2 className="font-serif-display text-3xl md:text-3.5xl font-bold leading-tight text-navy">
            {title}
          </h2>
          <p className="text-sm text-navy/90 leading-relaxed font-medium">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center shrink-0">
          {actions.map((action, idx) => {
            const baseClass = `inline-flex items-center justify-center font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-control transition-[background-color,color,border-color] duration-200 cursor-pointer ${getVariantClasses(
              action.variant
            )}`;

            if (action.isAnchor) {
              return (
                <a key={idx} href={action.to} onClick={action.onClick} className={baseClass}>
                  {action.label}
                </a>
              );
            }

            return (
              <Link key={idx} to={action.to} onClick={action.onClick} className={baseClass}>
                {action.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CTABand;
