import type { AgentId } from './agents';
import type { ClipName } from './films';

/** Which drawing in components/style-art previews the style. */
export type ArtKind =
  | 'avatar'
  | 'product'
  | 'cgi'
  | 'cartoon'
  | 'presenter'
  | 'collage'
  | 'behind'
  | 'glass'
  | 'stack'
  | 'glow'
  | 'serif'
  | 'spot'
  | 'split'
  | 'list'
  | 'pop'
  | 'react'
  | 'board'
  | 'wide'
  | 'saas'
  | 'land'
  | 'news'
  | 'podcast'
  | 'ref'
  | 'raw';

export type StylePreview = {
  name: string;
  art: ArtKind;
  colour: string;
  /** Position in the running order, so neighbouring previews use different talent and footage. */
  seed: number;
  /** A real reel made in this style. It takes the place of the drawing. */
  clip?: ClipName;
};

export type HouseStyle = StylePreview & { text: string; best: string };
export type LibraryGroup = 'On camera' | 'Faceless' | 'Podcast' | 'YouTube';
export type LibraryStyle = StylePreview & { group: LibraryGroup };
export type Workflow = StylePreview & { agent: AgentId; text: string };

const withSeeds = <T extends object>(styles: T[], first: number) =>
  styles.map((style, i) => ({ ...style, seed: first + i }));

export const HOUSE_STYLES: HouseStyle[] = withSeeds(
  [
    {
      name: 'Avatar Kinetic',
      clip: 'orders',
      art: 'avatar',
      colour: '#FFF21A',
      text: 'Faceless explainer with a corner avatar, pop-in UI cards and word-by-word pill captions.',
      best: 'Agency and business tips, service explainers',
    },
    {
      name: 'Realistic Live Visual',
      clip: 'kebabz',
      art: 'product',
      colour: '#F0803C',
      text: 'A photoreal or 3D hero visual in every scene, with kinetic captions.',
      best: 'Premium product and service explainers',
    },
    {
      name: 'FXJ Kinetic CGI',
      clip: 'cafffee',
      art: 'cgi',
      colour: '#7FD6C2',
      text: 'Cinematic motion-design world with huge kinetic type, named-method teaching and a keyword CTA.',
      best: 'Educational and framework content',
    },
    {
      name: 'AI Explainer System',
      clip: 'voice',
      art: 'cartoon',
      colour: '#6EC1F5',
      text: 'Cartoon-avatar animated explainer with an objection-handling sales demo.',
      best: 'Uniform series, sales content',
    },
    {
      name: 'NOT REAL Presenter',
      art: 'presenter',
      colour: '#B9A3F0',
      text: 'Realistic AI narrator with studio graphics and a mock app UI. Tool availability confirmed at intake.',
      best: 'AI presenter explainers',
    },
    {
      name: 'Vox Collage',
      art: 'collage',
      colour: '#F27F9B',
      text: 'Cut-out paper and photo layers with a 3D camera fly-through.',
      best: 'Story, history and documentary topics',
    },
  ],
  0,
);

/**
 * Style groups kept in this file but not shown on the site. Empty the list to bring YouTube back,
 * then set the count in the heading of features/styles to thirty-two.
 */
const HIDDEN_GROUPS: LibraryGroup[] = ['YouTube'];

const ALL_GROUPS: LibraryGroup[] = ['On camera', 'Faceless', 'Podcast', 'YouTube'];
export const LIBRARY_GROUPS = ALL_GROUPS.filter((group) => !HIDDEN_GROUPS.includes(group));

const ALL_LIBRARY_STYLES: Omit<LibraryStyle, 'seed'>[] = [
  { name: 'Giant Text Behind Head', group: 'On camera', art: 'behind', colour: '#FFF21A' },
  { name: 'Glass UI Graphics', group: 'On camera', art: 'glass', colour: '#6EC1F5' },
  { name: 'Stacked Word Captions', group: 'On camera', art: 'stack', colour: '#F0803C' },
  { name: 'Glowing Keywords', group: 'On camera', art: 'glow', colour: '#7FD6C2' },
  { name: 'Chrome Serif Text', group: 'On camera', art: 'serif', colour: '#C9CCD2' },
  { name: 'Dark Spotlight Text', group: 'On camera', art: 'spot', colour: '#FFF21A' },
  { name: 'Gradient Backdrop Explainer', group: 'On camera', art: 'presenter', colour: '#F27F9B' },
  { name: 'Split-Screen Whiteboard', group: 'On camera', art: 'split', colour: '#F4F1E4' },
  { name: 'Numbered List Overlay', group: 'On camera', art: 'list', colour: '#B9A3F0' },
  { name: 'Black-Stage Pop-Out', group: 'On camera', art: 'pop', colour: '#F0503C' },
  { name: 'Scrapbook Collage', group: 'On camera', art: 'collage', colour: '#7FD6C2' },
  { name: 'Video-on-Top Reaction', group: 'On camera', art: 'react', colour: '#6EC1F5' },
  { name: 'Big-Word App Cards', group: 'On camera', art: 'avatar', colour: '#F0803C' },
  { name: 'Paper Pop-Out', group: 'On camera', art: 'pop', colour: '#F4F1E4' },
  { name: 'Demo Board Shorts', group: 'On camera', art: 'board', colour: '#FFF21A' },
  { name: 'Long Video to Reels', group: 'On camera', art: 'wide', colour: '#F0503C' },
  {
    name: 'Product Launch Promo',
    clip: 'supplement',
    group: 'Faceless',
    art: 'product',
    colour: '#F27F9B',
  },
  { name: 'SaaS Product Demo', clip: 'store', group: 'Faceless', art: 'saas', colour: '#6EC1F5' },
  { name: 'Faceless B-Roll Reel', group: 'Faceless', art: 'land', colour: '#F0803C' },
  { name: 'Narrated Motion Graphics', group: 'Faceless', art: 'cgi', colour: '#FFF21A' },
  { name: 'Paper Cutout Explainer', group: 'Faceless', art: 'collage', colour: '#F4F1E4' },
  { name: 'Clean Grey Explainer', clip: 'idea', group: 'Faceless', art: 'saas', colour: '#C9CCD2' },
  { name: 'Feature News Reel', group: 'Faceless', art: 'news', colour: '#F0503C' },
  { name: 'Museum Poster Reel', group: 'Faceless', art: 'serif', colour: '#F0C46C' },
  { name: 'Dreamy Landscape Explainer', group: 'Faceless', art: 'land', colour: '#B9A3F0' },
  { name: 'Podcast Clip Styles', group: 'Podcast', art: 'podcast', colour: '#FFF21A' },
  { name: 'Full Edit', group: 'YouTube', art: 'wide', colour: '#FFF21A' },
  { name: 'Hook Intro', group: 'YouTube', art: 'spot', colour: '#F0503C' },
  { name: 'B-Roll Edit', group: 'YouTube', art: 'land', colour: '#7FD6C2' },
  { name: 'Simple Cuts', group: 'YouTube', art: 'wide', colour: '#6EC1F5' },
  { name: 'Split Captions', group: 'YouTube', art: 'split', colour: '#F27F9B' },
  { name: 'Flower Collage Intro', group: 'YouTube', art: 'collage', colour: '#F0803C' },
];

export const LIBRARY_STYLES: LibraryStyle[] = withSeeds(
  ALL_LIBRARY_STYLES.filter((style) => !HIDDEN_GROUPS.includes(style.group)),
  6,
);

export const WORKFLOWS: Workflow[] = withSeeds(
  [
    {
      name: 'Reference Copier',
      agent: 'copier',
      art: 'ref',
      colour: '#6EC1F5',
      text: 'Send a reference video. We recreate its style, motion graphics, layout, timing and lighting with your content. Style system only, and similarity scored.',
    },
    {
      name: 'Raw Video Editor',
      agent: 'editor',
      art: 'raw',
      colour: '#F0503C',
      text: 'Send raw footage. We remove silences, add jump cuts, captions and B-roll, and restructure it hook-first in any on-camera style. Podcast clipping and long-video-to-Reels too.',
    },
    {
      name: 'UGC / Product Ad',
      agent: 'stockist',
      art: 'product',
      colour: '#B9A3F0',
      text: 'Send a script and a product. You get a UGC-style ad, a CGI product hero, a UI or app demo, and a comment-keyword CTA.',
    },
  ],
  4,
);
