import { TeamPicture } from '@/components/team-picture';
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
        <TeamPicture
          className="group"
          picture="six-labelled"
          alt="Six characters, one per job, left to right: Direction and Script; Shot, Lighting and Composition; Pacing and Edit; Captions, Graphics and Motion; Sound; Final Check"
        />
        <Crew />
      </div>
    </section>
  );
}
