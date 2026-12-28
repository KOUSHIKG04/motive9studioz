import { Host, SectionHeading } from '@/components/ui/section-heading';
import { CaseList } from './case-list';
import './use-cases.css';

export function UseCases() {
  return (
    <section className="wrap cases">
      <div className="head left">
        <Host job="direction">Who it’s for</Host>
        <SectionHeading lead="Built for" rest="people who post." />
      </div>
      <CaseList />
    </section>
  );
}
