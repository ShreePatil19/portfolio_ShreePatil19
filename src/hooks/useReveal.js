import { useEffect, useRef } from 'react';

// If the observer never fires (odd scroll containers, print, automation),
// content must still appear. Reveal is progressive enhancement only.
export const REVEAL_SAFETY_MS = 1500;

export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      el.classList.add('visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    );
    observer.observe(el);

    const safety = setTimeout(() => el.classList.add('visible'), REVEAL_SAFETY_MS);

    return () => {
      observer.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return ref;
}
