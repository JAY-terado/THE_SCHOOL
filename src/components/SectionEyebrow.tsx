import React from 'react';

interface SectionEyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared editorial eyebrow badge pairing a horizontal gold rule with gold label text.
 */
const SectionEyebrow: React.FC<SectionEyebrowProps> = ({ children, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <span className="w-8 h-[1.5px] bg-gold shrink-0" aria-hidden="true" />
      <span className="text-sm font-medium text-gold">{children}</span>
    </div>
  );
};

export default SectionEyebrow;
