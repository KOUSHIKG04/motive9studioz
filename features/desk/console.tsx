'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { stillSrc } from '@/lib/content/films';
import { prefersReducedMotion } from '@/lib/media-queries';
import { BriefChat } from './brief-chat';
import { COLOURS, DESK_FILM, FACTS } from './desk-film';
import { Timeline } from './timeline';

/** The editing desk. Everything on it follows the clock of the real film. */
export function Console() {
  const consoleRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Set when the visitor pauses the film, so that scrolling back does not restart it. */
  const pausedByVisitor = useRef(false);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [briefed, setBriefed] = useState(false);

  useEffect(() => {
    const video = videoRef.current!;
    pausedByVisitor.current = prefersReducedMotion();
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (!entry.isIntersecting) return video.pause();
        setBriefed(true);
        if (!video.src) video.src = DESK_FILM.src;
        if (!pausedByVisitor.current) video.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    observer.observe(consoleRef.current!);
    return () => observer.disconnect();
  }, []);

  function togglePlay() {
    const video = videoRef.current!;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  const getTime = useCallback(() => videoRef.current!.currentTime, []);
  const seek = useCallback((time: number) => {
    const video = videoRef.current!;
    if (video.readyState) video.currentTime = time;
  }, []);

  return (
    <div ref={consoleRef} className="console">
      <BriefChat started={briefed} />
      <button
        className={paused ? 'screenv off' : 'screenv'}
        id="deskplay"
        aria-label="Pause or play the film"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          id="deskv"
          muted
          loop
          playsInline
          preload="none"
          poster={stillSrc('pop')}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
        <i />
      </button>
      <div className="facts">
        <h3>Read from this film</h3>
        <dl id="facts">
          {FACTS.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="sws" id="sws">
          {COLOURS.map((colour) => (
            <i key={colour} style={{ background: colour }} />
          ))}
        </div>
      </div>
      <Timeline running={onScreen} getTime={getTime} seek={seek} />
    </div>
  );
}
