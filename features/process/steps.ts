import type { JobId } from '@/lib/content/jobs';

type Step = { job: JobId; title: string; text: string };

/** Each step has a phone screen under the same title in step-screen.tsx. */
export const STEPS: Step[] = [
  {
    job: 'direction',
    title: 'Send',
    text: 'Your clip, product photos, app screens, script or a reference link. Whatever you have.',
  },
  {
    job: 'direction',
    title: 'Direction & Script',
    text: 'We agree the hook, the words and the call to action. You approve before we edit.',
  },
  {
    job: 'shot',
    title: 'Shot, Lighting & Composition',
    text: 'We check framing and light. If a reshoot would save the video, we tell you first.',
  },
  { job: 'pacing', title: 'Pacing & Edit', text: 'Dead air out, best takes in, story in order.' },
  {
    job: 'captions',
    title: 'Captions, Graphics & Motion',
    text: 'Readable on mute, graphics on the spoken word, your exact logo and labels, your brand colours.',
  },
  {
    job: 'sound',
    title: 'Sound',
    text: 'Voice clear, music matched and kept under it, effects on the beats.',
  },
  {
    job: 'check',
    title: 'Final Check',
    text: 'We check it frame by frame, then send your delivery pack. Nothing is posted without your approval.',
  },
];
