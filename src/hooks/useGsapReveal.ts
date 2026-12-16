import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies GSAP ScrollTrigger entrance and staggered grid animations
 * inside the given container ref while respecting reduced-motion preferences.
 */
export const useGsapReveal = (
  scopeRef: RefObject<HTMLElement | null>,
  refreshKey?: string | number
): void => {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-gsap="stagger"]');
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-gsap="item"]');
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, scope);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [scopeRef, refreshKey]);
};
