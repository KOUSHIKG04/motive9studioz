import type { AgentId } from '@/lib/content/agents';

type Step = { agent: AgentId; title: string; text: string };

/** Each step has a phone screen under the same title in step-screen.tsx. */
export const STEPS: Step[] = [
  {
    agent: 'producer',
    title: 'Intake',
    text: 'Share your goal, topic, logo, colours, footage and deadline. Style, format and budget are confirmed before any paid generation.',
  },
  {
    agent: 'narrator',
    title: 'Script',
    text: 'A fact-checked script with the hook in the first 2 seconds, or your exact script kept word for word.',
  },
  {
    agent: 'analyser',
    title: 'Style',
    text: 'Pick from 38+ styles or send a reference. It becomes a shot plan: scenes, timing, layout, motion, lighting.',
  },
  {
    agent: 'stockist',
    title: 'Assets',
    text: 'The library is checked before anything is generated. Your logo and labels are layered in, never redrawn.',
  },
  {
    agent: 'editor',
    title: 'Edit',
    text: 'Hook-first structure, jump cuts and B-roll, with a visual event every 0.5 to 1.5 seconds.',
  },
  {
    agent: 'specialist',
    title: 'Captions',
    text: 'Word-by-word kinetic captions, spell-checked and clear of the platform buttons.',
  },
  {
    agent: 'media',
    title: 'Voice and music',
    text: 'Voice cast to your brand, music ducked under it, and no dialogue gap over about 0.4 seconds unless it is deliberate.',
  },
  {
    agent: 'light',
    title: 'Lighting and colour',
    text: 'Key, fill and rim light, contact shadows, white balance and a final grade.',
  },
  {
    agent: 'stylist',
    title: 'Brand theme',
    text: 'Only the colour tokens change, so the style stays intact. Contrast is checked and your profile is saved.',
  },
  {
    agent: 'qc',
    title: 'Quality control',
    text: 'Every frame is checked against the brief. Below 92/100 it goes back for fixes.',
  },
  {
    agent: 'producer',
    title: 'Delivery',
    text: 'HD video, cover frame, ready-to-post caption, hashtags and posting guidance.',
  },
];
