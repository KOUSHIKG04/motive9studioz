import Image from 'next/image';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { Crew } from './crew';
import './team.css';

export function Team() {
  return (
    <section id="team" className="panelwrap">
      <div className="panel">
        <div className="head">
          <Host job="check">The six jobs</Host>
          <SectionHeading lead="Six jobs" rest="in every video." />
          <p>Most edits skip two of these. Ours don’t. Tap a character to see its job.</p>
        </div>
        <Image
          className="group"
          src="/assets/team/six-labelled.webp"
          alt="Six characters, one per job, left to right: Direction and Script; Shot, Lighting and Composition; Pacing and Edit; Captions, Graphics and Motion; Sound; Final Check"
          width={1900}
          height={850}
        />
        <Crew />
      </div>
    </section>
  );
}
