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
        <Host agent="light">Films</Host>
        <SectionHeading lead="Real films." rest="Every one in its own style." />
      </div>
      <div className="films">
        {FILMS.slice(0, 6).map((film, i) => (
          <Reveal as="article" key={film.id} className="film" index={i} tilt={16}>
            <Character id={film.host} />
            <FilmButton film={film} />
            <h3>{film.name}</h3>
            <p>{film.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
