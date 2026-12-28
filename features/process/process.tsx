import { Host, SectionHeading } from '@/components/ui/section-heading';
import { ProcessStage } from './process-stage';
import './process.css';
import './step-screen.css';

export function Process() {
  return (
    <ProcessStage
      heading={
        <>
          <Host job="pacing">How it works</Host>
          <SectionHeading lead="You send a clip." rest="You get a finished video." />
        </>
      }
    />
  );
}
