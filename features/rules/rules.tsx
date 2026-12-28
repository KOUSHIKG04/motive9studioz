import { Host, SectionHeading } from '@/components/ui/section-heading';
import { TrackedLink } from '@/components/ui/button';
import { SITE } from '@/lib/site';
import { Reveal } from '@/components/motion/reveal';
import './rules.css';

const RULES = [
  'Every video gets all six jobs. Nothing is skipped to save time.',
  'Your exact logo, product label and app screens. Never redrawn by AI.',
  'Your brand colours on any style, without changing the style itself.',
  'Captions readable on mute, clear of the face and inside safe zones.',
  'Music matched to the piece and always kept under the voice.',
  'A final check of spelling, logo, audio and frozen frames before delivery.',
];

export function Rules() {
  return (
    <section className="wrap rules">
      <div className="head left">
        <Host job="check">Why Motive9</Host>
        <SectionHeading lead="Six things" rest="we won’t bend on." />
        <p>
          Motive9 is a two-person agency. Websites and custom tools are our specialty, and Studio
          Master is our video arm, so the same team can build your store and the videos that launch
          it.{' '}
          <TrackedLink href={SITE.motive9} trackAs="site">
            Visit Motive9
          </TrackedLink>
        </p>
      </div>
      <ul id="rules">
        {RULES.map((rule, i) => (
          <Reveal as="li" key={rule} index={i}>
            {rule}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
