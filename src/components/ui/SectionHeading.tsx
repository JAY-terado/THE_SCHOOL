import React from 'react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Unified section header maintaining WCAG AA contrast on both light (offwhite/cream) and dark (navy) surfaces.
 */
const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${
        isCenter ? 'text-center max-w-2xl mx-auto' : 'text-left max-w-2xl'
      } mb-12 md:mb-14 space-y-3 ${className}`}
    >
      <span
        className={`text-xs font-semibold uppercase tracking-widest block ${
          isDark ? 'text-gold-light' : 'text-gold-ink'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-serif-display text-3xl md:text-4.5xl font-bold leading-tight ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-sm leading-relaxed ${
            isCenter ? 'max-w-xl mx-auto' : 'max-w-2xl'
          } ${isDark ? 'text-white/75' : 'text-muted'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
