import { Host, SectionHeading } from '@/components/ui/section-heading';
import { ProcessStage } from './process-stage';
import './process.css';
import './step-screen.css';

export function Process() {
  return (
    <ProcessStage
      heading={
        <>
          <Host agent="editor">How it works</Host>
          <SectionHeading lead="You send an idea." rest="You post a video." />
        </>
      }
    />
  );
}
