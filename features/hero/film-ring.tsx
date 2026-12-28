'use client';

import { useRef } from 'react';
import { Character } from '@/components/character';
import { Clip } from '@/components/clip';
import { useOpenFilm } from '@/components/film-player/film-player';
import { AGENTS } from '@/lib/content/agents';
import { FILMS } from '@/lib/content/films';
import { useRingSpin } from './use-ring-spin';

/** Every film three times, so that the ring is long enough to fill the screen. */
const CARDS = [...FILMS, ...FILMS, ...FILMS];

/** Ring of looping previews seen from the inside. Drag it, or use the arrow keys, to spin. */
export function FilmRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const openFilm = useOpenFilm();
  const spin = useRingSpin(ringRef, CARDS.length);

  return (
    <div
      ref={ringRef}
      id="ring"
      className="ring"
      tabIndex={0}
      role="group"
      aria-label="Video style previews. Use the left and right arrow keys to spin."
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          spin.turn(event.key === 'ArrowLeft' ? 1 : -1);
        }
        if (event.key === 'Enter' && event.target === event.currentTarget) {
          openFilm(CARDS[spin.frontCard()].id);
        }
      }}
    >
      <div className="cyl">
        {CARDS.map(({ id, name, clip }, i) => (
          // Hidden until useRingSpin has given every card its place.
          <div key={i} className="rc" style={{ visibility: 'hidden' }}>
            <Character id={AGENTS[i % AGENTS.length].id} eager />
            <button
              tabIndex={-1}
              aria-label={`Play ${name}`}
              onClick={() => !spin.wasDragged() && openFilm(id)}
            >
              <Clip clip={clip} />
              <small>{name}</small>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
