import { Character } from '@/components/character';
import { Reveal } from '@/components/motion/reveal';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { PackScreen } from './pack-screen';
import { NEEDS, PACK_STEPS } from './packs';
import './workflows.css';
import './pack-screen.css';

export function Workflows() {
  return (
    <section id="workflows" className="wrap">
      <div className="head">
        <Host job="sound">Skill packs</Host>
        <SectionHeading lead="Rather edit it yourself?" rest="Do it in Claude." />
      </div>
      <div className="flows">
        {PACK_STEPS.map((step, i) => (
          <Reveal
            as="article"
            key={step.name}
            className="fl3"
            index={i}
            tilt={6}
            style={{ '--c': step.colour }}
          >
            <div className="top">
              <PackScreen step={step.name} />
              <Character id={step.job} />
            </div>
            <div>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <h3 className="needs">What you need</h3>
      <ul className="caps">
        {NEEDS.map((need, i) => (
          <Reveal as="li" key={need} index={i}>
            {need}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
