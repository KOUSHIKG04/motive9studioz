import { Character } from '@/components/character';
import { ChooseStyleButton } from '@/components/enquiry/choose-style-button';
import { Reveal } from '@/components/motion/reveal';
import { StyleArt } from '@/components/style-art/style-art';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { WORKFLOWS } from '@/lib/content/styles';
import './workflows.css';

const CAPABILITIES = [
  'UGC-style content and product ads',
  'Talking-head editing, raw footage to polished Reel',
  'Realistic AI presenter explainers, with tools and credits confirmed at intake',
  'Faceless explainers, CGI product commercials and motion graphics',
  'Podcast clips, YouTube edits and long-to-short clipping',
  'Brand-themed series: same style, your colours',
];

export function Workflows() {
  return (
    <section id="workflows" className="wrap">
      <div className="head">
        <Host agent="copier">Workflows</Host>
        <SectionHeading lead="Already have material?" rest="Start here." />
      </div>
      <div className="flows">
        {WORKFLOWS.map((workflow, i) => (
          <Reveal
            as="article"
            key={workflow.name}
            className="fl3"
            index={i}
            tilt={6}
            style={{ '--c': workflow.colour }}
          >
            <div className="top">
              <StyleArt preview={workflow} />
              <Character id={workflow.agent} />
            </div>
            <div>
              <h3>{workflow.name}</h3>
              <p>{workflow.text}</p>
              <ChooseStyleButton styleName={workflow.name}>Start with this</ChooseStyleButton>
            </div>
          </Reveal>
        ))}
      </div>
      <ul className="caps">
        {CAPABILITIES.map((capability, i) => (
          <Reveal as="li" key={capability} index={i}>
            {capability}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
