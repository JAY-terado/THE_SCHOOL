import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ActionLink {
  label: string;
  to?: string;
  isHash?: boolean;
  onClick?: () => void;
}

interface CtaBandProps {
  title: string;
  description: string;
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
  tertiaryAction?: ActionLink;
  surface?: 'cream' | 'offwhite';
}

const CtaBand: React.FC<CtaBandProps> = ({
  title,
  description,
  primaryAction,
  secondaryAction,
  tertiaryAction,
  surface = 'cream',
}) => {
  const bgClass =
    surface === 'cream'
      ? 'bg-cream border-t border-bordercream'
      : 'bg-white border-t border-bordercream';

  const renderAction = (action: ActionLink, isPrimary: boolean) => {
    const className = isPrimary
      ? 'w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 xl:px-6 rounded-lg bg-navy text-white font-medium text-sm hover:bg-navy/90 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2'
      : 'w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 xl:px-6 rounded-lg bg-white border border-bordercream text-navy font-medium text-sm hover:border-navy/40 hover:bg-cream transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2';

    if (action.onClick || !action.to) {
      return (
        <button type="button" onClick={action.onClick} className={className}>
          <span>{action.label}</span>
          {isPrimary && <ArrowRight size={16} strokeWidth={1.5} />}
        </button>
      );
    }

    if (action.isHash) {
      return (
        <a href={action.to} className={className}>
          <span>{action.label}</span>
          {isPrimary && <ArrowRight size={16} strokeWidth={1.5} />}
        </a>
      );
    }

    return (
      <Link to={action.to} className={className}>
        <span>{action.label}</span>
        {isPrimary && <ArrowRight size={16} strokeWidth={1.5} />}
      </Link>
    );
  };

  return (
    <section className={`py-12 sm:py-14 md:py-16 px-4 sm:px-6 md:pr-14 xl:px-8 ${bgClass}`}>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8">
        <div className="max-w-xl space-y-2">
          <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-medium text-navy leading-[1.15]">
            {title}
          </h2>
          <p className="text-sm md:text-[15px] text-muted leading-relaxed">
            {description}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap lg:justify-end gap-3 shrink-0 w-full sm:w-auto">
          {renderAction(primaryAction, true)}
          {secondaryAction && renderAction(secondaryAction, false)}
          {tertiaryAction && renderAction(tertiaryAction, false)}
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
