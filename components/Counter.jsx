'use client';

import { useEffect, useRef, useState } from 'react';

// Counts up from 0 to `to` the first time it scrolls into view.
// Without JavaScript, or with "reduce motion" switched on, it simply shows the final number.
export default function Counter({ to = 150, suffix = '+', duration = 2000 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined;

    let frame = 0;
    let started = false;
    setValue(0);

    const run = () => {
      const startedAt = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        setValue(Math.round(to * progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((entry) => entry.isIntersecting)) {
          started = true;
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="facts__counter-number">
      {value}
      {suffix}
    </span>
  );
}
