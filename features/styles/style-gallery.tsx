'use client';

import { useEffect, useRef, useState } from 'react';
import { ChooseButton } from '@/components/enquiry/choose-button';
import { StyleArt } from '@/components/style-art/style-art';
import { track } from '@/lib/analytics';
import { DIVISIONS } from '@/lib/content/styles';
import { DivisionCard, DivisionDetail } from './division-cards';

/** With no division chosen, the gallery shows this many styles of each one. */
const TASTE = 2;

export function StyleGallery() {
  /** Id of the division shown in full, or null for all nine. */
  const [chosenId, setChosenId] = useState<string | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);
  const chosen = DIVISIONS.find(({ id }) => id === chosenId);

  // Every division has its own link, such as /#talking-head.
  useEffect(() => {
    const openLinked = () => {
      const linked = DIVISIONS.findIndex(({ id }) => `#${id}` === location.hash);
      if (linked < 0) return;
      setChosenId(DIVISIONS[linked].id);
      const filter = filterRef.current!;
      const chip = filter.children[linked + 1] as HTMLElement;
      filter.scrollLeft = chip.offsetLeft - filter.offsetLeft - 20;
      filter.scrollIntoView();
      track('division_view', DIVISIONS[linked].name);
    };
    openLinked();
    addEventListener('hashchange', openLinked);
    return () => removeEventListener('hashchange', openLinked);
  }, []);

  function pick(id: string | null) {
    setChosenId(id);
    // On phones both lists are swipe rows: start them from the beginning again.
    houseRef.current!.scrollLeft = 0;
    libraryRef.current!.scrollLeft = 0;
    history.replaceState(null, '', `#${id ?? 'styles'}`);
    track('division_view', id ?? 'All');
  }

  return (
    <>
      <div
        ref={filterRef}
        className="chips"
        id="filter"
        role="group"
        aria-label="Choose a division"
      >
        <button aria-pressed={!chosen} onClick={() => pick(null)}>
          All
        </button>
        {DIVISIONS.map(({ id, name }) => (
          <button key={id} aria-pressed={id === chosenId} onClick={() => pick(id)}>
            {name}
          </button>
        ))}
      </div>
      <div ref={houseRef} className={chosen ? 'house solo' : 'house'}>
        {chosen ? (
          <DivisionDetail key={chosen.id} division={chosen} />
        ) : (
          DIVISIONS.map((division) => <DivisionCard key={division.id} division={division} />)
        )}
      </div>
      <div ref={libraryRef} className="lib">
        {(chosen ? [chosen] : DIVISIONS).flatMap((division) =>
          division.styles.slice(0, chosen ? undefined : TASTE).map((style) => (
            <ChooseButton
              key={`${division.id}-${style.name}`}
              className="lb"
              choice={{ division: division.name, style: style.name }}
              aria-label={`${style.name}, start with this style`}
            >
              <StyleArt preview={style} />
              {style.name}
              <small>{division.name}</small>
            </ChooseButton>
          )),
        )}
      </div>
    </>
  );
}
