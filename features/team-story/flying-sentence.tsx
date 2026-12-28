'use client';

import { Fragment, useRef } from 'react';
import { Character } from '@/components/character';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import type { JobId } from '@/lib/content/jobs';
import { useTeamFlight } from './use-team-flight';

/** The sentence in parts. After each part, its character stands in the text. */
const PARTS: { text: string; job?: JobId }[] = [
  { text: 'Direction decides it,', job: 'direction' },
  { text: 'lighting frames it,', job: 'shot' },
  { text: 'pacing moves it,', job: 'pacing' },
  { text: 'graphics explain it,', job: 'captions' },
  { text: 'sound carries it,', job: 'sound' },
  { text: 'and Final Check', job: 'check' },
  { text: 'doesn’t let it leave with a mistake.' },
];
const JOBS_IN_ORDER = PARTS.flatMap((part) => part.job ?? []);

/** The six characters walk on, then each one flies into its place in the sentence as you scroll. */
export function FlyingSentence() {
  const pinRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useTeamFlight(pinRef, !reducedMotion);

  return (
    <div ref={pinRef} className="litpin">
      <p id="lit">
        {PARTS.map(({ text, job }) => (
          <Fragment key={text}>
            {text.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span>{word}</span>{' '}
              </Fragment>
            ))}
            {job && (
              <>
                <span className="in">{reducedMotion && <Character id={job} />}</span>{' '}
              </>
            )}
          </Fragment>
        ))}
      </p>
      <div id="fly" aria-hidden="true">
        {!reducedMotion &&
          JOBS_IN_ORDER.map((job) => (
            <div key={job}>
              <Character id={job} eager />
            </div>
          ))}
      </div>
    </div>
  );
}
