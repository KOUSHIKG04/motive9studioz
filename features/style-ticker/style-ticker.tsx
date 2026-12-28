import { Fragment } from 'react';
import { Character } from '@/components/character';
import { JOBS } from '@/lib/content/jobs';
import { DIVISIONS } from '@/lib/content/styles';
import { TickerBand } from './ticker-band';
import './style-ticker.css';

const NAMES = DIVISIONS.map((division) => division.name);
/** Shown twice in a row, so that the band can loop without a seam. */
const COPIES = [0, 1];

export function StyleTicker() {
  return (
    <TickerBand>
      {COPIES.map((copy) =>
        NAMES.map((name, i) => (
          <Fragment key={`${copy}-${name}`}>
            <span>{name}</span>
            <Character id={JOBS[i % JOBS.length].id} />
          </Fragment>
        )),
      )}
    </TickerBand>
  );
}
