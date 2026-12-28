'use client';

import { useState, type ReactNode } from 'react';
import { ChooseButton } from '@/components/enquiry/choose-button';
import { StyleArt } from '@/components/style-art/style-art';
import { track } from '@/lib/analytics';
import { DIVISIONS } from '@/lib/content/styles';
import { GOALS } from './goals';

export function GoalChoices({ heading }: { heading: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const { divisions } = GOALS[selected];

  return (
    <div className="panel pick">
      <div>
        {heading}
        <div className="goals" role="group" aria-label="What do you have?">
          {GOALS.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={i === selected}
              onClick={() => {
                setSelected(i);
                track('picker_goal', label);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="recs" aria-live="polite">
        {divisions.map((name, i) => (
          // The goal in the key replays the entrance for every pick.
          <div key={`${selected}-${name}`} style={{ animationDelay: `${i * 0.08}s` }}>
            <StyleArt preview={DIVISIONS.find((division) => division.name === name)!} />
            <b>{name}</b>
            <ChooseButton choice={{ division: name }}>Start with this</ChooseButton>
          </div>
        ))}
      </div>
    </div>
  );
}
