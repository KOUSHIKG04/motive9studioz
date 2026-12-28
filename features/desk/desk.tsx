import { Host, SectionHeading } from '@/components/ui/section-heading';
import { Console } from './console';
import './desk.css';

export function Desk() {
  return (
    <section id="desk" className="desk" aria-label="A film on the editing desk">
      <div className="deskin">
        <div className="head">
          <Host agent="editor">On the desk</Host>
          <SectionHeading lead="One brief in." rest="Watch it come together." />
        </div>
        <Console />
      </div>
    </section>
  );
}
