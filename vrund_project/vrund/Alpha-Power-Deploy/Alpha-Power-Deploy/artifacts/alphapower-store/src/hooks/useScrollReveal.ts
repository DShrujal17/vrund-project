import { useEffect, useRef } from 'react';

export function useScrollReveal(selector = '[data-reveal]', threshold = 0.12) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    const els = document.querySelectorAll(selector);
    els.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observerRef.current?.observe(el);
      }
    });

    return () => observerRef.current?.disconnect();
  }, [selector, threshold]);
}
