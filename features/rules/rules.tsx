import { Host, SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/motion/reveal';
import './rules.css';

const RULES = [
  'Your exact logo and product label, never redrawn.',
  'No pasted lips on a still avatar.',
  'No invented proof, prices, results, testimonials or client names.',
  'Licensed assets only. Reference copying means the style system only.',
  'Cost estimated before paid generation. No surprise spend.',
  'Nothing is posted without your approval.',
];

export function Rules() {
  return (
    <section className="wrap rules">
      <div className="head left">
        <Host agent="qc">Our studio rules</Host>
        <SectionHeading lead="Six things" rest="we won’t bend on." />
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
