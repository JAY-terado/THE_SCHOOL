import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/scroll';
import SectionEyebrow from './SectionEyebrow';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  bannerImage?: string;
  bannerAlt?: string;
  bannerPosition?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  titleAccent,
  description,
  bannerImage,
  bannerAlt = '',
  bannerPosition = 'object-[center_18%]',
}) => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          delay: 0.04,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        }
      );

      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.95,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [title, eyebrow]);

  return (
    <section
      className={`relative bg-navy text-white border-b border-gold/15 overflow-hidden ${
        bannerImage
          ? 'lg:min-h-[340px] xl:min-h-[390px] lg:flex lg:items-center'
          : ''
      }`}
    >
      {/* Desktop full-bleed pre-graded navy banner */}
      {bannerImage && (
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0"
        >
          <img
            src={bannerImage}
            alt=""
            fetchPriority="high"
            className={`w-full h-full object-cover ${bannerPosition}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgb(var(--navy-rgb)) 0%, rgb(var(--navy-rgb) / 0.86) 36%, rgb(var(--navy-rgb) / 0.18) 64%, rgb(var(--navy-rgb) / 0) 100%)',
            }}
          />
        </div>
      )}

      {/* Mobile & Tablet top banner photo focused on the right-side subject */}
      {bannerImage && (
        <div className="lg:hidden relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-navy">
          <img
            src={bannerImage}
            alt={bannerAlt}
            fetchPriority="high"
            className="w-full h-full object-cover object-[85%_18%] sm:object-[76%_18%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgb(var(--navy-rgb) / 0.1) 0%, rgb(var(--navy-rgb) / 0.05) 48%, rgb(var(--navy-rgb)) 100%)',
            }}
          />
        </div>
      )}

      <div
        className={`relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 xl:px-8 ${
          bannerImage
            ? 'pt-2 pb-10 sm:pt-4 sm:pb-12 lg:py-16 xl:py-20'
            : 'py-12 sm:py-16 xl:py-20 [@media(max-height:680px)]:py-10'
        }`}
      >
        <div
          ref={contentRef}
          className={`space-y-3 sm:space-y-4 ${
            bannerImage ? 'max-w-xl lg:max-w-[54%]' : 'max-w-3xl'
          }`}
        >
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="font-serif-display text-3xl sm:text-5xl xl:text-[56px] [@media(max-height:680px)]:text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-white">
            {title}
            {titleAccent && (
              <>
                <br />
                <span className="text-gold font-normal">{titleAccent}</span>
              </>
            )}
          </h1>
          <p className="text-white/80 text-sm sm:text-[15px] md:text-[17px] max-w-xl leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div
        ref={ruleRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold/60 via-gold/25 to-transparent origin-left"
      />
    </section>
  );
};

export default PageHeader;
