import { Fragment } from 'react';
import { ChooseButton } from '@/components/enquiry/choose-button';
import { WANTS_EDITING } from '@/components/enquiry/enquiry-provider';
import { ButtonLink } from '@/components/ui/button';
import { FilmRing } from './film-ring';
import './hero.css';

const PROOF = [
  '9 divisions',
  '6 jobs in every video',
  'Exact logo and labels',
  'English / Kannada',
];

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
        <PoppingWords text="Short videos," />{' '}
        <span>
          <PoppingWords text="edited properly." from={2} />
        </span>{' '}
        <small>
          <PoppingWords text="Skills, if you’d rather edit them yourself." from={4} />
        </small>
      </h1>
      <p className="lead">
        Send us your raw clip, product photos or app screens and get a finished Reel back. Or edit
        it yourself with the same workflows, as skill packs for Claude.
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
      <div className="ctas">
        <ChooseButton look="dark" choice={{ want: WANTS_EDITING }}>
          Start a video
        </ChooseButton>
        <ButtonLink look="pale" href="#workflows" trackAs="cta_packs">
          Browse skill packs
        </ButtonLink>
      </div>
      <ul className="proof">
        {PROOF.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
