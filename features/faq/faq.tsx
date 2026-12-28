import { Reveal } from '@/components/motion/reveal';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { QUESTIONS } from './questions';
import './faq.css';

export function Faq() {
  return (
    <section id="faq" className="wrap faq">
      <div className="head left">
        <Host agent="narrator">Questions</Host>
        <SectionHeading lead="Good to know" rest="before you start." />
      </div>
      <div id="qa">
        {QUESTIONS.map(({ question, answer }, i) => (
          <Reveal as="details" key={question} index={i} open={i === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
