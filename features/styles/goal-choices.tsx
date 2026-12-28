'use client';

import { useState, type ReactNode } from 'react';
import { ChooseStyleButton } from '@/components/enquiry/choose-style-button';
import { StyleArt } from '@/components/style-art/style-art';
import { track } from '@/lib/analytics';
import { HOUSE_STYLES, LIBRARY_STYLES, WORKFLOWS } from '@/lib/content/styles';
import { GOALS } from './goals';

const EVERY_STYLE = [...HOUSE_STYLES, ...LIBRARY_STYLES, ...WORKFLOWS];

export function GoalChoices({ heading }: { heading: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const { goal, styles } = GOALS[selected];

  return (
    <div className="panel pick">
      <div>
        {heading}
        <div className="goals" role="group" aria-label="Choose your goal">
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
        {styles.map((name, i) => (
          // The goal in the key replays the entrance for every pick.
          <div key={`${selected}-${name}`} style={{ animationDelay: `${i * 0.08}s` }}>
            <StyleArt preview={EVERY_STYLE.find((style) => style.name === name)!} />
            <b>{name}</b>
            <ChooseStyleButton styleName={name} goal={goal}>
              Start with this
            </ChooseStyleButton>
          </div>
        ))}
      </div>
    </div>
  );
}
