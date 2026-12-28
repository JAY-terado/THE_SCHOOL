import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const initLenis = (): Lenis | null => {
  if (typeof window === 'undefined') return null;
  if (lenisInstance) return lenisInstance;

  if (prefersReducedMotion()) {
    return null;
  }

  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  return lenis;
};

export const destroyLenis = (): void => {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
};

export const getLenis = (): Lenis | null => lenisInstance;

// Human-paced smooth easing (gentle acceleration, natural cruise, soft landing)
const humanScrollEasing = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const scrollToTop = (immediate = true): void => {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, {
      immediate,
      duration: immediate ? undefined : 1.1,
      easing: immediate ? undefined : humanScrollEasing,
    });
  } else if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }
};

// Compute the exact offset needed so Lenis lands flush beneath the sticky navbar
// while compensating for html { scroll-padding-top } (which Lenis subtracts automatically).
export const getHeaderScrollOffset = (): number => {
  if (typeof window === 'undefined') return 0;
  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 76;
  const scrollPadding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop
  );
  const rootPadding = Number.isNaN(scrollPadding) ? 0 : scrollPadding;
  return Math.round(rootPadding - headerHeight);
};

export const scrollToTarget = (
  target: string | HTMLElement,
  offset?: number,
  duration?: number
): void => {
  const resolvedOffset = offset ?? getHeaderScrollOffset();

  if (lenisInstance) {
    let computedDuration = duration;
    if (computedDuration === undefined) {
      const el =
        typeof target === 'string'
          ? document.getElementById(target.startsWith('#') ? target.slice(1) : target)
          : target;
      const distance = el
        ? Math.abs(el.getBoundingClientRect().top + resolvedOffset)
        : 600;
      computedDuration = Math.min(1.5, Math.max(0.95, distance / 650));
    }

    lenisInstance.scrollTo(target, {
      offset: resolvedOffset,
      duration: computedDuration,
      easing: humanScrollEasing,
    });
    return;
  }

  if (typeof target === 'string') {
    const id = target.startsWith('#') ? target.slice(1) : target;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }
};

export const stopLenis = (): void => {
  lenisInstance?.stop();
};

export const startLenis = (): void => {
  lenisInstance?.start();
};
