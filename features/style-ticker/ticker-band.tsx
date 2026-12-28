'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { clamp, mix } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/media-queries';

/** Endless moving band that speeds up and leans with the scroll. Its content must repeat once. */
export function TickerBand({ children }: { children: ReactNode }) {
  const bandRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const strip = stripRef.current!;
    let x = 0;
    let lastScroll = scrollY;
    let speed = 0;
    let frame = 0;
    let lastRun = 0;

    const run = (now: number) => {
      // The speeds are per frame at 60 frames a second. Other screens are scaled to match.
      const frames = lastRun ? Math.min(3, ((now - lastRun) * 60) / 1000) : 1;
      lastRun = now;
      speed = mix(speed, (scrollY - lastScroll) / (frames || 1), 1 - 0.88 ** frames);
      lastScroll = scrollY;
      x = (x + (1.1 + Math.abs(speed) * 0.5) * frames) % (strip.scrollWidth / 2);
      strip.style.transform = `translateX(${-x}px) skewX(${clamp(-speed * 0.35, -14, 14)}deg)`;
      frame = requestAnimationFrame(run);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      lastScroll = scrollY;
      lastRun = 0;
      frame = requestAnimationFrame(run);
    });
    observer.observe(bandRef.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={bandRef} className="ticker" aria-hidden="true">
      <div ref={stripRef}>{children}</div>
    </div>
  );
}
