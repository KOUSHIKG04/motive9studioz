import type { AgentId } from '@/lib/content/agents';

type UseCase = { title: string; text: string; styleName: string; agent: AgentId };

export const USE_CASES: UseCase[] = [
  {
    title: 'Supplement or e-commerce store launch',
    text: 'Product videos, UGC ads and store launch content.',
    styleName: 'UGC / Product Ad',
    agent: 'stockist',
  },
  {
    title: 'Gym or local business enquiries',
    text: 'Reels built around a comment-keyword CTA.',
    styleName: 'Avatar Kinetic',
    agent: 'producer',
  },
  {
    title: 'Creator talking-head series',
    text: 'Raw footage in, one consistent look out.',
    styleName: 'Raw Video Editor',
    agent: 'editor',
  },
  {
    title: 'Podcast to clips',
    text: 'Long conversations cut into short vertical clips.',
    styleName: 'Podcast Clip Styles',
    agent: 'media',
  },
  {
    title: 'Agency white-label production',
    text: 'Extra production capacity, themed to each client.',
    styleName: 'Help me choose',
    agent: 'stylist',
  },
];
