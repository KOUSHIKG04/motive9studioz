import type { AgentId } from '@/lib/content/agents';

/** An icon is a file name in public/assets/tools. Without one, the name is set in large type. */
type Tool = { name: string; does: string; icon?: string };
type ToolTab = { name: string; host: AgentId; tools: Tool[] };

export const TOOL_TABS: ToolTab[] = [
  {
    name: 'Video',
    host: 'stockist',
    tools: [
      { name: 'Higgsfield', does: 'Cinematic shots and camera moves', icon: 'higgsfield' },
      { name: 'Google Flow', does: 'Scenes and connected clips', icon: 'googleflow' },
      { name: 'Muse', does: 'Video clips from a prompt', icon: 'muse' },
      { name: 'Midjourney', does: 'Look frames and visual style', icon: 'midjourney' },
    ],
  },
  {
    name: 'LLM brain',
    host: 'producer',
    tools: [
      {
        name: 'Claude',
        does: 'The brain behind the team: planning, scripts and checks',
        icon: 'claude',
      },
    ],
  },
  {
    name: 'Editing',
    host: 'editor',
    tools: [
      { name: 'VN', does: 'Quick cuts for Reels' },
      { name: 'Premiere Pro', does: 'Full timeline edits', icon: 'premiere' },
      { name: 'DaVinci Resolve', does: 'Colour grade and finish', icon: 'davinci' },
    ],
  },
  {
    name: 'Voice and sound',
    host: 'media',
    tools: [
      { name: 'ElevenLabs', does: 'Voiceover and sound', icon: 'elevenlabs' },
      { name: 'VoiceStudio', does: 'Voice creation', icon: 'voicestudio' },
    ],
  },
];
