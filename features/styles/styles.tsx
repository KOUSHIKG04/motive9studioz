import { Host, SectionHeading } from '@/components/ui/section-heading';
import { StyleGallery } from './style-gallery';
import './styles.css';

export function Styles() {
  return (
    <section id="styles" className="wrap">
      <div className="head left">
        <Host agent="stockist">Styles</Host>
        <SectionHeading lead="Six house styles." rest="Twenty-six more in the library." />
      </div>
      <StyleGallery />
    </section>
  );
}
