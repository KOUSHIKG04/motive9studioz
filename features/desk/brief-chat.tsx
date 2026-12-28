'use client';

import { useEffect, useState } from 'react';
import { Character } from '@/components/character';
import { prefersReducedMotion } from '@/lib/media-queries';
import { DESK_FILM, JOBS } from './desk-film';

const { brief } = DESK_FILM;

/** The client's brief types itself out, then the team picks up its jobs one by one. */
export function BriefChat({ started }: { started: boolean }) {
  const [typed, setTyped] = useState(0);
  const [jobsStarted, setJobsStarted] = useState(0);
  const [jobsDone, setJobsDone] = useState(0);

  useEffect(() => {
    if (!started) return;
    const timers: number[] = [];
    const after = (ms: number, run: () => void) => timers.push(window.setTimeout(run, ms));

    if (prefersReducedMotion()) {
      after(0, () => {
        setTyped(brief.length);
        setJobsDone(JOBS.length);
      });
    } else {
      const typingTime = (brief.length / 2) * 34;
      for (let end = 2; end < brief.length + 2; end += 2) {
        after((end / 2) * 34, () => setTyped(end));
      }
      JOBS.forEach((_, i) => {
        after(typingTime + 500 + i * 900, () => setJobsStarted(i + 1));
        after(typingTime + 1300 + i * 900, () => setJobsDone(i + 1));
      });
    }
    return () => timers.forEach(clearTimeout);
  }, [started]);

  return (
    <div className="chat">
      <p className="bub" id="ask">
        {brief.slice(0, typed)}
        {/* Keeps the bubble at its full size while the text is typed. */}
        <span style={{ visibility: 'hidden' }}>{brief.slice(typed)}</span>
      </p>
      <ul id="jobs">
        {JOBS.map(({ agent, text }, i) => (
          <li
            key={agent}
            className={`${i < jobsStarted ? 'now' : ''} ${i < jobsDone ? 'done' : ''}`.trim()}
          >
            <Character id={agent} />
            <span>{text}</span>
            <u />
          </li>
        ))}
      </ul>
    </div>
  );
}
