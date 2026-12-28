import { Fragment } from 'react';
import { FilmRing } from './film-ring';
import './hero.css';

/** Words that pop in one after the other. `from` is how many words came before these. */
function PoppingWords({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <i style={{ animationDelay: `${(from + i) * 0.07}s` }}>{word}</i>
    </Fragment>
  ));
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <h1>
        <PoppingWords text="An 11-member AI video studio" />{' '}
        <span>
          <PoppingWords text="for your brand." from={5} />
        </span>
      </h1>
      <p className="lead">
        Script, style, visuals, voice, music, captions, lighting, brand theme and QC. One specialist
        team creating your videos A to Z.
      </p>
      <div className="ringwrap">
        <p className="note n1">
          drag to spin{' '}
          <svg viewBox="0 0 90 60" aria-hidden="true">
            <path d="M6 8q70-8 62 40M56 38l12 12 12-14" />
          </svg>
        </p>
        <FilmRing />
      </div>
    </section>
  );
}
