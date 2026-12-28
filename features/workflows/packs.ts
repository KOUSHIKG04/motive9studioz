import type { JobId } from '@/lib/content/jobs';
import type { StylePreview } from '@/lib/content/styles';

type PackStep = StylePreview & { job: JobId; text: string };

/** How a skill pack works, from the ZIP to the first edit. */
export const PACK_STEPS: PackStep[] = [
  {
    name: 'What’s in the ZIP',
    job: 'direction',
    art: 'zip',
    colour: '#7FD6C2',
    seed: 0,
    text: 'One ZIP per division: the skill for Claude, its styles and templates, the six job guides for that division, and a user guide.',
  },
  {
    name: 'Install it once',
    job: 'pacing',
    art: 'path',
    colour: '#B9A3F0',
    seed: 1,
    text: 'Upload the ZIP as a skill in Claude. For Claude Code on Windows, unzip it into %USERPROFILE%\\.claude\\skills\\ instead.',
  },
  {
    name: 'Name a style and send a clip',
    job: 'captions',
    art: 'ask',
    colour: '#6EC1F5',
    seed: 2,
    text: '“Use studio-master-talking-head, dark-spotlight-text style. Here is my clip. Check the shot and lighting first, show me the cut list before rendering.”',
  },
];

export const NEEDS = [
  'A Claude plan that supports skills or Claude Code',
  'A computer that can render video',
  'AI clone, CGI and UGC casting styles need connected tools. You pay those providers for credits; the pack does not include them',
  'Some styles need a test render on your setup before you rely on them',
  'You approve the plan before any long render or paid generation',
  'A pack is a set of instructions for Claude. It is not an app and does not edit by itself',
];
