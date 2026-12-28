import type { VideoGoal } from '@/components/enquiry/enquiry-provider';

type GoalPick = {
  label: string;
  /** What the goal field of the enquiry form is set to. */
  goal: VideoGoal;
  /** Style and workflow names from lib/content/styles.ts. */
  styles: string[];
};

export const GOALS: GoalPick[] = [
  {
    label: 'Sell a product',
    goal: 'Sell',
    styles: ['Product Launch Promo', 'UGC / Product Ad', 'Realistic Live Visual'],
  },
  {
    label: 'Explain a service',
    goal: 'Explain',
    styles: ['Avatar Kinetic', 'FXJ Kinetic CGI', 'SaaS Product Demo'],
  },
  {
    label: 'Edit my raw footage',
    goal: 'Edit my footage',
    styles: ['Raw Video Editor', 'Glowing Keywords', 'Stacked Word Captions'],
  },
  { label: 'Copy that viral reel', goal: 'Copy a reference', styles: ['Reference Copier'] },
  { label: 'Show an AI person talking', goal: 'AI presenter', styles: ['NOT REAL Presenter'] },
  {
    label: 'Teach a topic',
    goal: 'Explain',
    styles: ['Vox Collage', 'AI Explainer System', 'Narrated Motion Graphics'],
  },
];
