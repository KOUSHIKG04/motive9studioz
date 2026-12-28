import { Host, SectionHeading } from '@/components/ui/section-heading';
import { CaseList } from './case-list';
import './use-cases.css';

export function UseCases() {
  return (
    <section className="wrap cases">
      <div className="head left">
        <Host agent="specialist">Use cases</Host>
        <SectionHeading lead="Built for" rest="brands that post." />
      </div>
      <CaseList />
    </section>
  );
}
