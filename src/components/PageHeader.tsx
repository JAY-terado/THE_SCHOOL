import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/scroll';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  titleAccent,
  description,
}) => {
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [title, eyebrow]);

  return (
    <section className="bg-navy text-white py-12 sm:py-16 xl:py-20 [@media(max-height:680px)]:py-10 px-4 sm:px-6 md:pr-14 xl:px-8 border-b border-gold/20">
      <div className="max-w-6xl mx-auto">
        <div ref={contentRef} className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="inline-block text-[13px] font-medium text-gold-light">
            {eyebrow}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-5xl xl:text-6xl [@media(max-height:680px)]:text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-white">
            {title}
            {titleAccent && (
              <>
                <br />
                <span className="text-gold-light font-normal">{titleAccent}</span>
              </>
            )}
          </h1>
          <p className="text-white/75 text-sm sm:text-[15px] md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
