import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MASCOT_CATALOG } from '../data/mascots';
import type { MascotId } from '../data/mascots';

type MascotSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'lineup';
type MascotVariant = 'bare' | 'framed' | 'badge' | 'callout';
type MascotAnimate = 'none' | 'pop' | 'settle';

interface MascotCompanionProps {
  id: MascotId;
  size?: MascotSize;
  variant?: MascotVariant;
  alt?: string;
  title?: string;
  message?: string;
  caption?: string;
  action?: React.ReactNode;
  eager?: boolean;
  animate?: MascotAnimate;
  className?: string;
  imgClassName?: string;
}

const SIZE_CLASSES: Record<MascotSize, string> = {
  xs: 'h-16 sm:h-[72px] w-auto',
  sm: 'h-24 sm:h-28 w-auto',
  md: 'h-32 sm:h-36 lg:h-40 w-auto',
  lg: 'h-40 sm:h-48 lg:h-52 w-auto',
  xl: 'h-52 sm:h-64 lg:h-72 w-auto',
  lineup: 'w-full h-auto max-w-4xl',
};

const BADGE_PADDING: Record<MascotSize, string> = {
  xs: 'w-16 h-16 p-1.5',
  sm: 'w-24 h-24 p-2',
  md: 'w-32 h-32 p-2.5',
  lg: 'w-40 h-40 p-3',
  xl: 'w-52 h-52 p-4',
  lineup: 'w-full p-4',
};

/**
 * Reusable, accessible TSE Wolf mascot companion component.
 * Renders verified transparent PNG assets from `public/MASCOTS/` with consistent
 * aspect preservation, lazy decoding, and optional light-pedestal framing for dark surfaces.
 */
const MascotCompanion: React.FC<MascotCompanionProps> = ({
  id,
  size = 'md',
  variant = 'bare',
  alt,
  title,
  message,
  caption,
  action,
  eager = false,
  animate = 'none',
  className = '',
  imgClassName = '',
}) => {
  const prefersReduced = useReducedMotion();
  const asset = MASCOT_CATALOG[id];
  const resolvedAlt = alt ?? asset.alt;

  const imgEl = (
    <img
      src={asset.src}
      alt={resolvedAlt}
      width={asset.width}
      height={asset.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`${
        variant === 'badge'
          ? 'w-full h-full object-contain'
          : `${SIZE_CLASSES[size]} object-contain select-none`
      } ${imgClassName}`.trim()}
    />
  );

  const wrapAnimation = (node: React.ReactNode) => {
    if (animate === 'none' || prefersReduced) return node;
    if (animate === 'pop') {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex justify-center"
        >
          {node}
        </motion.div>
      );
    }
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex justify-center"
      >
        {node}
      </motion.div>
    );
  };

  if (variant === 'callout') {
    return (
      <div
        className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-5 rounded-2xl bg-cream/70 border border-bordercream p-4 sm:p-5 ${className}`.trim()}
      >
        <div className="shrink-0 flex items-center justify-center">
          {wrapAnimation(imgEl)}
        </div>
        {(title || message || action) && (
          <div className="text-center sm:text-left space-y-1.5 min-w-0">
            {title && (
              <h4 className="font-serif-display text-lg font-medium text-navy leading-snug">
                {title}
              </h4>
            )}
            {message && (
              <p className="text-[13px] text-muted leading-relaxed">
                {message}
              </p>
            )}
            {action && <div className="pt-1">{action}</div>}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full bg-ivory border border-gold/45 shadow-[0_6px_18px_rgb(var(--navy-rgb)/0.08)] overflow-hidden shrink-0 ${BADGE_PADDING[size]} ${className}`.trim()}
      >
        {wrapAnimation(imgEl)}
      </div>
    );
  }

  if (variant === 'framed') {
    return (
      <figure
        className={`inline-flex flex-col items-center rounded-2xl bg-ivory border border-gold/35 p-3 sm:p-4 shadow-[0_10px_28px_rgb(var(--navy-rgb)/0.08)] ${className}`.trim()}
      >
        {wrapAnimation(imgEl)}
        {caption && (
          <figcaption className="mt-2.5 pt-2 border-t border-bordercream/80 w-full text-center text-[11px] font-medium text-navy/75">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={`inline-flex flex-col items-center ${className}`.trim()}>
      {wrapAnimation(imgEl)}
      {caption && (
        <figcaption className="mt-1.5 text-[11px] font-medium text-muted text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default MascotCompanion;
