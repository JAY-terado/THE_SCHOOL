import React, { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { prefersReducedMotion } from '../utils/scroll';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  desktopImage: string;
  mobileImage?: string;
  imageAlt: string;
  objectPosition?: string;
  headlineTop?: string;
  headlineBottom?: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  facts: { num: string; label: string }[];
  disableAnimations?: boolean;
}

const AUTOPLAY_MS = 6000;

const HeroCarousel: React.FC<HeroCarouselProps> = ({
  slides,
  facts,
  disableAnimations = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);

  const bgRef = useRef<HTMLDivElement | null>(null);
  const fixedContentRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const noMotion = reducedMotion || disableAnimations;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isHoveredOrFocused || reducedMotion || slides.length <= 1) {
      return;
    }
    const timer = setInterval(nextSlide, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isHoveredOrFocused, reducedMotion, nextSlide, slides.length]);

  useEffect(() => {
    if (noMotion || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { opacity: 0.35 },
        {
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [activeIndex, noMotion]);

  useEffect(() => {
    if (noMotion || !fixedContentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fixedContentRef.current,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [noMotion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const currentSlide = slides[activeIndex];
  const headlineTop = currentSlide.headlineTop ?? 'WHERE POTENTIAL';
  const headlineBottom = currentSlide.headlineBottom ?? 'BECOMES EXCELLENCE';
  const headlineKey = `${headlineTop}|${headlineBottom}`;
  const prevHeadlineKeyRef = useRef<string>(headlineKey);

  useEffect(() => {
    if (prevHeadlineKeyRef.current === headlineKey) return;
    prevHeadlineKeyRef.current = headlineKey;
    if (noMotion || !headlineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [headlineKey, noMotion]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="The School of Excellence Highlights"
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocus={() => setIsHoveredOrFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoveredOrFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className="relative w-full flex-1 bg-navy text-white flex flex-col justify-end px-4 md:px-14 pt-16 sm:pt-24 pb-3.5 sm:pb-6 lg:pb-7 md:[@media(max-height:680px)]:pt-10 md:[@media(max-height:680px)]:pb-3.5 overflow-hidden"
    >
      {/* Photography */}
      <div className="absolute inset-0 pointer-events-none">
        <div ref={bgRef} className="absolute inset-0">
          {currentSlide.mobileImage ? (
            <>
              <img
                src={currentSlide.desktopImage}
                alt={currentSlide.imageAlt}
                fetchPriority={activeIndex === 0 ? 'high' : undefined}
                className={`hidden md:block w-full h-full object-cover ${currentSlide.objectPosition ?? 'object-[center_20%]'
                  }`}
              />
              <img
                src={currentSlide.mobileImage}
                alt={currentSlide.imageAlt}
                fetchPriority={activeIndex === 0 ? 'high' : undefined}
                className="md:hidden w-full h-full object-cover object-top"
              />
            </>
          ) : (
            <img
              src={currentSlide.desktopImage}
              alt={currentSlide.imageAlt}
              fetchPriority={activeIndex === 0 ? 'high' : undefined}
              className={`w-full h-full object-cover ${currentSlide.objectPosition ?? 'object-[center_20%]'
                }`}
            />
          )}
        </div>

        {/* Bottom Navy Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgb(var(--navy-rgb) / 0) 0%, rgb(var(--navy-rgb) / 0) 42%, rgb(var(--navy-rgb) / 0.76) 74%, rgb(var(--navy-rgb) / 0.95) 100%)',
          }}
        />
      </div>

      {/* Left / Right Arrows (kept clear of faces on small mobile) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className={`group flex absolute left-2.5 sm:left-4 md:left-6 top-[36%] sm:top-1/2 -translate-y-1/2 z-20 w-9 h-10 sm:w-10 sm:h-12 md:w-11 md:h-14 rounded-xl bg-navy/45 backdrop-blur-md border border-white/20 text-white/90 shadow-[0_8px_24px_rgb(var(--navy-rgb)/0.28)] hover:bg-gold hover:text-navy hover:border-gold items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          disableAnimations ? '' : 'active:scale-[0.97]'
        }`}
      >
        <ChevronLeft
          size={18}
          strokeWidth={1.5}
          className={disableAnimations ? '' : 'transition-transform duration-150 group-hover:-translate-x-0.5'}
        />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className={`group flex absolute right-2.5 sm:right-4 md:right-6 top-[36%] sm:top-1/2 -translate-y-1/2 z-20 w-9 h-10 sm:w-10 sm:h-12 md:w-11 md:h-14 rounded-xl bg-navy/45 backdrop-blur-md border border-white/20 text-white/90 shadow-[0_8px_24px_rgb(var(--navy-rgb)/0.28)] hover:bg-gold hover:text-navy hover:border-gold items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          disableAnimations ? '' : 'active:scale-[0.97]'
        }`}
      >
        <ChevronRight
          size={18}
          strokeWidth={1.5}
          className={disableAnimations ? '' : 'transition-transform duration-150 group-hover:translate-x-0.5'}
        />
      </button>

      {/* Fixed Lower-Center Hero Title + Stats Strip */}
      <div
        ref={fixedContentRef}
        className="relative z-10 max-w-5xl mx-auto w-full space-y-3.5 sm:space-y-5 md:[@media(max-height:680px)]:space-y-3"
      >
        <div ref={headlineRef} className="text-center max-w-3xl mx-auto">
          <h1 className="font-serif-display font-medium leading-[1.04] tracking-[-0.02em] text-white [text-shadow:0_2px_18px_rgb(var(--navy-rgb)/0.65)]">
            <span className="block text-lg sm:text-3xl md:text-3xl lg:text-4xl md:[@media(max-height:680px)]:text-2xl text-white/95">
              {headlineTop}
            </span>
            <span className="block text-[26px] sm:text-5xl md:text-[52px] lg:text-[56px] xl:text-[64px] md:[@media(max-height:680px)]:text-[36px] text-gold mt-0.5">
              {headlineBottom}
            </span>
          </h1>
        </div>

        {/* 4-Column Stats Strip */}
        <div className="border-t border-white/20 pt-3 sm:pt-4 lg:pt-5 md:[@media(max-height:680px)]:pt-2.5 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2.5 sm:gap-5 md:[@media(max-height:680px)]:gap-2.5">
          {facts.map((fact, idx) => (
            <div key={fact.label} className="text-center relative px-1.5">
              <span className="block font-serif-display text-xl sm:text-2xl md:text-[26px] xl:text-3xl md:[@media(max-height:680px)]:text-xl font-medium text-gold tabular-nums leading-tight">
                {fact.num}
              </span>
              <span className="block text-[11px] sm:text-xs text-white/85 mt-0.5 leading-snug">
                {fact.label}
              </span>
              {idx < facts.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-7 w-px bg-white/15" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
