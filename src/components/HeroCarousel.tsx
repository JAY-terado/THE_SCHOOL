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
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  facts: { num: string; label: string }[];
}

const AUTOPLAY_MS = 6000;

const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides, facts }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);

  const bgRef = useRef<HTMLDivElement | null>(null);
  const fixedContentRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion] = useState(() => prefersReducedMotion());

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

  // Smooth GSAP image crossfade only — fixed headline stays stationary
  useEffect(() => {
    if (reducedMotion || !bgRef.current) return;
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
  }, [activeIndex, reducedMotion]);

  // Subtle initial entrance for the fixed hero overlay on page load
  useEffect(() => {
    if (reducedMotion || !fixedContentRef.current) return;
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
  }, [reducedMotion]);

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
      className="relative flex-1 bg-navy text-white flex flex-col justify-end px-4 md:px-8 pt-24 pb-6 md:pt-28 md:pb-8 overflow-hidden"
    >
      {/* Crystal-Clear Background Photography (unobstructed upper 55% + bottom scrim only) */}
      <div className="absolute inset-0 pointer-events-none">
        <div ref={bgRef} className="absolute inset-0">
          {currentSlide.mobileImage ? (
            <>
              <img
                src={currentSlide.desktopImage}
                alt={currentSlide.imageAlt}
                fetchPriority={activeIndex === 0 ? 'high' : undefined}
                className={`hidden md:block w-full h-full object-cover ${
                  currentSlide.objectPosition ?? 'object-[center_20%]'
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
              className={`w-full h-full object-cover ${
                currentSlide.objectPosition ?? 'object-[center_20%]'
              }`}
            />
          )}
        </div>

        {/* Bottom-only Navy Gradient Scrim: top stays 100% crystal clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 31, 58, 0) 0%, rgba(11, 31, 58, 0) 44%, rgba(11, 31, 58, 0.72) 74%, rgba(11, 31, 58, 0.94) 100%)',
          }}
        />
      </div>

      {/* Left / Right Side Arrows (mid-height, clear of RightActionTabs on md+) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="group flex absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-12 md:w-11 md:h-14 rounded-xl bg-navy/45 backdrop-blur-md border border-white/20 text-white/90 shadow-[0_8px_24px_rgba(7,20,38,0.28)] hover:bg-gold hover:text-navy hover:border-gold active:scale-[0.97] items-center justify-center transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <ChevronLeft
          size={20}
          strokeWidth={1.5}
          className="transition-transform duration-150 group-hover:-translate-x-0.5"
        />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="group flex absolute right-3 md:right-14 top-1/2 -translate-y-1/2 z-20 w-10 h-12 md:w-11 md:h-14 rounded-xl bg-navy/45 backdrop-blur-md border border-white/20 text-white/90 shadow-[0_8px_24px_rgba(7,20,38,0.28)] hover:bg-gold hover:text-navy hover:border-gold active:scale-[0.97] items-center justify-center transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <ChevronRight
          size={20}
          strokeWidth={1.5}
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </button>

      {/* Fixed Lower-Center Hero Title + Stats Strip */}
      <div ref={fixedContentRef} className="relative z-10 max-w-5xl mx-auto w-full space-y-6">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-serif-display font-medium leading-[1.05] tracking-[-0.02em] text-white [text-shadow:0_2px_18px_rgba(7,20,38,0.65)]">
            <span className="block text-2xl sm:text-3xl md:text-4xl text-white/95">
              WHERE POTENTIAL
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[64px] text-gold-light mt-0.5">
              BECOMES EXCELLENCE
            </span>
          </h1>
        </div>

        {/* 4-Column Stats Strip */}
        <div className="border-t border-white/20 pt-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {facts.map((fact, idx) => (
            <div key={fact.label} className="text-center relative px-2">
              <span className="block font-serif-display text-2xl md:text-3xl font-medium text-gold-light tabular-nums">
                {fact.num}
              </span>
              <span className="block text-xs text-white/85 mt-0.5">
                {fact.label}
              </span>
              {idx < facts.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-white/15" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
