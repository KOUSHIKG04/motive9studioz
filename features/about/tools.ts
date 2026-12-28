import type { JobId } from '@/lib/content/jobs';

/** An icon is a file name in public/assets/tools. Without one, the name is set in large type. */
type Tool = { name: string; does: string; icon?: string };
type ToolTab = { name: string; host: JobId; tools: Tool[] };

export const TOOL_TABS: ToolTab[] = [
  {
    name: 'Video',
    host: 'shot',
    tools: [
      { name: 'Higgsfield', does: 'Cinematic shots and camera moves', icon: 'higgsfield' },
      { name: 'Google Flow', does: 'Scenes and connected clips', icon: 'googleflow' },
      { name: 'Muse', does: 'Video clips from a prompt', icon: 'muse' },
      { name: 'Midjourney', does: 'Look frames and visual style', icon: 'midjourney' },
    ],
  },
  {
    name: 'LLM brain',
    host: 'direction',
    tools: [
      {
        name: 'Claude',
        does: 'Planning, scripts and checks',
        icon: 'claude',
      },
    ],
  },
  {
    name: 'Editing',
    host: 'pacing',
    tools: [
      { name: 'VN', does: 'Quick cuts for Reels' },
      { name: 'Premiere Pro', does: 'Full timeline edits', icon: 'premiere' },
      { name: 'DaVinci Resolve', does: 'Colour grade and finish', icon: 'davinci' },
    ],
  },
  {
    name: 'Voice and sound',
    host: 'sound',
    tools: [
      { name: 'ElevenLabs', does: 'Voiceover and sound', icon: 'elevenlabs' },
      { name: 'VoiceStudio', does: 'Voice creation', icon: 'voicestudio' },
    ],
  },
];
