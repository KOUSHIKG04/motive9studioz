import { Reveal } from '@/components/motion/reveal';
import { Host, SectionHeading } from '@/components/ui/section-heading';
import { QUESTION_GROUPS } from './questions';
import './faq.css';

export function Faq() {
  return (
    <section id="faq" className="wrap faq">
      <div className="head left">
        <Host job="shot">Questions</Host>
        <SectionHeading lead="Good to know" rest="before you start." />
      </div>
      <div id="qa">
        {QUESTION_GROUPS.map(({ title, questions }, group) => (
          <div key={title} className="qgroup">
            <h3>{title}</h3>
            {questions.map(({ question, answer }, i) => (
              <Reveal as="details" key={question} index={i} open={group === 0 && i === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
