import { useEffect } from 'react';

/**
 * Reveals [data-reveal] elements as they enter the viewport.
 * Elements already in view are shown immediately, and reduced-motion users
 * skip observation entirely.
 */
export default function useScrollReveal(deps = []) {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll('[data-reveal]:not(.is-revealed)'),
    );
    if (!nodes.length) return undefined;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-revealed'));
      return undefined;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top < viewportHeight * 0.94) {
        node.classList.add('is-revealed');
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, deps);
}
