import { SectionHeading } from '@/components/ui/section-heading';
import { GoalChoices } from './goal-choices';
import './goal-picker.css';

export function GoalPicker() {
  return (
    <section className="panelwrap" id="picker">
      <GoalChoices heading={<SectionHeading lead="Not sure?" rest="Tell us what you have." />} />
    </section>
  );
}
