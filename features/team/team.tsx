import { Host, SectionHeading } from '@/components/ui/section-heading';
import { Crew } from './crew';
import './team.css';

export function Team() {
  return (
    <section id="team" className="panelwrap">
      <div className="panel">
        <div className="head">
          <Host agent="producer">Meet the team</Host>
          <SectionHeading lead="Eleven specialists." rest="One studio." />
          <p>Tap a character to see what goes in and what comes out.</p>
        </div>
        <Crew />
      </div>
    </section>
  );
}
