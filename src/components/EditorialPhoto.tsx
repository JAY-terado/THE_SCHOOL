import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { stopLenis, startLenis } from '../utils/scroll';

interface EditorialPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  aspectClass?: string;
  objectPosition?: 'object-top' | 'object-center';
  priority?: boolean;
  className?: string;
  framed?: boolean;
}

const EditorialPhoto: React.FC<EditorialPhotoProps> = ({
  src,
  alt,
  width,
  height,
  caption,
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'object-top',
  priority = false,
  className = '',
  framed = true,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) {
      startLenis();
      return;
    }
    stopLenis();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      startLenis();
    };
  }, [isLightboxOpen]);

  const wrapperClass = framed
    ? `bg-white border border-bordercream rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${className}`
    : `overflow-hidden ${className}`;

  return (
    <>
      <figure className={wrapperClass}>
        <div className={`relative ${aspectClass} w-full bg-cream overflow-hidden group`}>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover ${objectPosition} transition-[transform,opacity] duration-500 ease-smooth group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`View larger image: ${caption || alt}`}
            className="absolute bottom-3 right-3 w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-navy/85 text-white border border-white/15 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-navy transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Maximize2 size={15} strokeWidth={1.5} />
          </button>
        </div>

        {caption && (
          <figcaption className="px-4 py-3 bg-cream-light border-t border-bordercream text-xs text-muted leading-snug">
            {caption}
          </figcaption>
        )}
      </figure>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isLightboxOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={caption || alt}
                className="fixed inset-0 z-[110] flex items-start sm:items-center [@media(max-height:680px)]:items-start justify-center p-3 sm:p-6 overflow-y-auto"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setIsLightboxOpen(false)}
                  className="fixed inset-0 bg-navy-dark/80 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.98, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-w-4xl w-full bg-offwhite border border-bordercream rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.35)] my-auto"
                >
                  <div className="relative bg-navy-dark flex items-center justify-center max-h-[70dvh] [@media(max-height:680px)]:max-h-[60dvh] overflow-hidden">
                    <img
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      className="w-full max-h-[70dvh] [@media(max-height:680px)]:max-h-[60dvh] object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(false)}
                      aria-label="Close image viewer"
                      className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-navy/90 text-white border border-white/15 flex items-center justify-center hover:bg-navy transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <X size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-offwhite border-t border-bordercream flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <p className="text-xs sm:text-sm text-navy font-medium leading-snug">
                      {caption || alt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(false)}
                      className="h-9 px-4 rounded-lg bg-cream border border-bordercream text-navy text-xs font-medium hover:bg-bordercream/40 transition-colors duration-150 shrink-0 self-end sm:self-auto"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default EditorialPhoto;
