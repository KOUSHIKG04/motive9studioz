import type { JobId } from '@/lib/content/jobs';

type PackStep = { name: string; job: JobId; colour: string; text: string };

/** The pack used as the example on all three phones. */
export const EXAMPLE_SKILL = 'studio-master-faceless';

/** How a skill pack works. Each step has a phone screen under the same name in pack-screen.tsx. */
export const PACK_STEPS: PackStep[] = [
  {
    name: 'Open the ZIP',
    job: 'direction',
    colour: '#7FD6C2',
    text: 'One ZIP per division: the skill for Claude, its styles and templates, the six job guides for that division, and a user guide.',
  },
  {
    name: 'Add it to Claude once',
    job: 'pacing',
    colour: '#B9A3F0',
    text: 'Upload the ZIP as a skill in Claude. For Claude Code on Windows, unzip it into %USERPROFILE%\\.claude\\skills\\ instead.',
  },
  {
    name: 'Call the skill and send your script',
    job: 'captions',
    colour: '#6EC1F5',
    text: 'Type the skill name, say what you want and paste your script. You approve the plan before Claude renders the video.',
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
