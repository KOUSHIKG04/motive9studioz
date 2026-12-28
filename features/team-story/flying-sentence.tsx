'use client';

import { Fragment, useRef } from 'react';
import { Character } from '@/components/character';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import type { AgentId } from '@/lib/content/agents';
import { useTeamFlight } from './use-team-flight';

/** The sentence in parts. After each part, its character stands in the text. */
const PARTS: { text: string; agent?: AgentId }[] = [
  { text: 'Producer plans it,', agent: 'producer' },
  { text: 'Narrator scripts it,', agent: 'narrator' },
  { text: 'Editor cuts it,', agent: 'editor' },
  { text: 'Light Boy lights it,', agent: 'light' },
  { text: 'Brand Stylist themes it,', agent: 'stylist' },
  { text: 'Media Orchestrator mixes it,', agent: 'media' },
  { text: 'and QC', agent: 'qc' },
  { text: 'lets nothing leave below 92/100.' },
];
const TEAM = PARTS.flatMap((part) => part.agent ?? []);

/** The team walks on, then each one flies into their place in the sentence as you scroll. */
export function FlyingSentence() {
  const pinRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useTeamFlight(pinRef, !reducedMotion);

  return (
    <div ref={pinRef} className="litpin">
      <p id="lit">
        {PARTS.map(({ text, agent }) => (
          <Fragment key={text}>
            {text.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span>{word}</span>{' '}
              </Fragment>
            ))}
            {agent && (
              <>
                <span className="in">{reducedMotion && <Character id={agent} />}</span>{' '}
              </>
            )}
          </Fragment>
        ))}
      </p>
      <div id="fly" aria-hidden="true">
        {!reducedMotion &&
          TEAM.map((agent) => (
            <div key={agent}>
              <Character id={agent} eager />
            </div>
          ))}
      </div>
    </div>
  );
}
