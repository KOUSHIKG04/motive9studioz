import { Character } from '@/components/character';
import { Reveal } from '@/components/motion/reveal';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { FILMS } from '@/lib/content/films';
import { FilmButton } from './film-button';
import './films.css';

export function Films() {
  return (
    <section id="work" className="wrap work">
      <div className="head">
        <Host job="shot">Work samples</Host>
        <SectionHeading lead="See the styles" rest="working." />
      </div>
      <div className="films">
        {FILMS.slice(0, 6).map((film, i) => (
          <Reveal as="article" key={film.id} className="film" index={i} tilt={16}>
            <Character id={film.host} />
            <FilmButton film={film} />
            <h3>{film.name}</h3>
            <p>{film.text}</p>
            <p className="made">{film.style}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
