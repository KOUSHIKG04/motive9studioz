'use client';

import { useRef, useState } from 'react';
import { ChooseStyleButton } from '@/components/enquiry/choose-style-button';
import { StyleArt } from '@/components/style-art/style-art';
import { track } from '@/lib/analytics';
import {
  HOUSE_STYLES,
  LIBRARY_GROUPS,
  LIBRARY_STYLES,
  WORKFLOWS,
  type HouseStyle,
  type Workflow,
} from '@/lib/content/styles';

const FILTERS = ['All', 'House', ...LIBRARY_GROUPS, 'Workflows'] as const;
type Filter = (typeof FILTERS)[number];

function largeCards(filter: Filter): (HouseStyle | Workflow)[] {
  if (filter === 'All' || filter === 'House') return HOUSE_STYLES;
  return filter === 'Workflows' ? WORKFLOWS : [];
}

export function StyleGallery() {
  const [filter, setFilter] = useState<Filter>('All');
  const houseRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  function pick(next: Filter) {
    setFilter(next);
    // On phones both lists are swipe rows: start them from the beginning again.
    houseRef.current!.scrollLeft = 0;
    libraryRef.current!.scrollLeft = 0;
    track('style_filter', next);
  }

  return (
    <>
      <div className="chips" id="filter" role="group" aria-label="Filter styles">
        {FILTERS.map((name) => (
          <button key={name} aria-pressed={name === filter} onClick={() => pick(name)}>
            {name}
          </button>
        ))}
      </div>
      <div ref={houseRef} className="house">
        {largeCards(filter).map((style) => (
          <article key={style.name} className="hs">
            <StyleArt preview={style} />
            <div>
              <h3>{style.name}</h3>
              <p>{style.text}</p>
              {'best' in style && <p className="best">Best for: {style.best}</p>}
              <ChooseStyleButton styleName={style.name}>Make mine in this style</ChooseStyleButton>
            </div>
          </article>
        ))}
      </div>
      <div ref={libraryRef} className="lib">
        {LIBRARY_STYLES.filter((style) => filter === 'All' || style.group === filter).map(
          (style) => (
            <ChooseStyleButton
              key={style.name}
              className="lb"
              styleName={style.name}
              aria-label={`${style.name}, make mine in this style`}
            >
              <StyleArt preview={style} />
              {style.name}
              <small>{style.group}</small>
            </ChooseStyleButton>
          ),
        )}
      </div>
    </>
  );
}
