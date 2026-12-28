import { Fragment } from 'react';
import { Character } from '@/components/character';
import { AGENTS } from '@/lib/content/agents';
import { LIBRARY_STYLES } from '@/lib/content/styles';
import { TickerBand } from './ticker-band';
import './style-ticker.css';

const NAMES = LIBRARY_STYLES.slice(0, 14).map((style) => style.name);
/** Shown twice in a row, so that the band can loop without a seam. */
const COPIES = [0, 1];

export function StyleTicker() {
  return (
    <TickerBand>
      {COPIES.map((copy) =>
        NAMES.map((name, i) => (
          <Fragment key={`${copy}-${name}`}>
            <span>{name}</span>
            <Character id={AGENTS[i % AGENTS.length].id} />
          </Fragment>
        )),
      )}
    </TickerBand>
  );
}
