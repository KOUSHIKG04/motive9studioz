import { Host, SectionHeading } from '@/components/ui/section-heading';
import { StyleGallery } from './style-gallery';
import './styles.css';

export function Styles() {
  return (
    <section id="styles" className="wrap">
      <div className="head left">
        <Host job="captions">Nine divisions</Host>
        <SectionHeading lead="Pick the kind of video" rest="you make." />
      </div>
      <StyleGallery />
    </section>
  );
}
