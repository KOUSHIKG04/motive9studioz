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
  | 'raw'
  | 'zip'
  | 'path'
  | 'ask'
  | 'zip'
  | 'path'
  | 'ask';

export type StylePreview = {
  name: string;
  art: ArtKind;
  colour: string;
  /** Position in the running order, so neighbouring previews use different talent and footage. */
  seed: number;
  /** A real reel made in this style. It takes the place of the drawing. */
  clip?: ClipName;
};

export type Division = StylePreview & {
  /** Also the link to the division, for example /#talking-head. */
  id: string;
  line: string;
  who: string;
  give: string;
  get: string;
  note: string;
  styles: StylePreview[];
};

/** Styles kept in this file but not shown on the site. Return false to bring YouTube back. */
const isHidden = (style: { name: string }) => style.name.startsWith('YouTube');

type Unseeded<T> = Omit<T, 'seed'>;

/** The nine divisions. Style names are menu items from the user guide: do not rename them. */
const ALL_DIVISIONS: (Unseeded<Omit<Division, 'styles'>> & { styles: Unseeded<StylePreview>[] })[] =
  [
    {
      id: 'raw-footage-editor',
      name: 'Raw Footage Editor',
      art: 'raw',
      colour: '#F0503C',
      line: 'Raw or long footage, cut into something people finish.',
      who: 'Creators, podcasters and anyone with raw or long footage.',
      give: 'Raw or long footage',
      get: 'Tight vertical clips and Reels, or a finished wide edit',
      note: 'Raw-to-Retention is the default style.',
      styles: [
        { name: 'Raw-to-Retention', art: 'raw', colour: '#F0503C' },
        { name: 'Long Video to Reels', art: 'wide', colour: '#FFF21A' },
        { name: 'Podcast Clip Styles', art: 'podcast', colour: '#FFF21A' },
        { name: 'YouTube Full Edit', art: 'wide', colour: '#FFF21A' },
        { name: 'YouTube B-Roll Edit', art: 'land', colour: '#7FD6C2' },
        { name: 'YouTube Hook Intro', art: 'spot', colour: '#F0503C' },
        { name: 'YouTube Simple Cuts', art: 'wide', colour: '#6EC1F5' },
        { name: 'YouTube Split Captions', art: 'split', colour: '#F27F9B' },
      ],
    },
    {
      id: 'faceless',
      name: 'Faceless',
      art: 'cgi',
      clip: 'idea',
      colour: '#7FD6C2',
      line: 'A full explainer without you on camera.',
      who: 'Brands and creators who don’t want to be on camera.',
      give: 'Topic or script, plus assets and logo',
      get: 'A faceless explainer Reel with voiceover, visuals and captions',
      note: 'Send only a topic if that is all you have.',
      styles: [
        { name: 'Realistic Live-Visual', clip: 'kebabz', art: 'product', colour: '#F0803C' },
        { name: 'FXJ Kinetic CGI/Typography', clip: 'cafffee', art: 'cgi', colour: '#7FD6C2' },
        { name: 'Vox Collage', art: 'collage', colour: '#F27F9B' },
        { name: 'Clean Grey Explainer', clip: 'idea', art: 'saas', colour: '#C9CCD2' },
        { name: 'Dreamy Landscape Explainer', art: 'land', colour: '#B9A3F0' },
        { name: 'Faceless B-Roll Reel', art: 'land', colour: '#F0803C' },
        { name: 'Feature News Reel', art: 'news', colour: '#F0503C' },
        { name: 'Museum Poster Reel', art: 'serif', colour: '#F0C46C' },
        { name: 'Narrated Motion Graphics', art: 'cgi', colour: '#FFF21A' },
        { name: 'Paper Cutout Explainer', art: 'collage', colour: '#F4F1E4' },
        { name: 'Kinetic Typography', art: 'stack', colour: '#6EC1F5' },
        { name: 'Realistic Card Explainer', art: 'avatar', colour: '#F0803C' },
      ],
    },
    {
      id: 'not-real-ai-clone',
      name: 'NOT REAL / AI Clone',
      art: 'presenter',
      colour: '#B9A3F0',
      line: 'An AI presenter version of you.',
      who: 'Founders and creators who want an AI presenter of themselves.',
      give: 'Presenter photos, a voice note and a script, with consent',
      get: 'A realistic AI presenter video with synced graphics',
      note: 'The AI is disclosed in the hook. Tools and credits are confirmed first.',
      styles: [
        { name: 'NOT REAL AI Studio Presenter', art: 'presenter', colour: '#B9A3F0' },
        { name: 'Clone Speech-Synced Graphics', art: 'glass', colour: '#6EC1F5' },
        { name: 'AI Clone Presenter Builder', art: 'list', colour: '#7FD6C2' },
        { name: 'Clone Presenter', art: 'presenter', colour: '#F27F9B' },
      ],
    },
    {
      id: 'cgi-commercial',
      name: 'CGI Commercial',
      art: 'product',
      clip: 'range',
      colour: '#F0803C',
      line: 'Your product as the hero of a CGI ad.',
      who: 'Product brands and shops launching a product.',
      give: 'Product photos and the exact label artwork',
      get: 'A hyper-real CGI product hero video or ad',
      note: 'Your label is composited as supplied, never redrawn.',
      styles: [
        { name: 'Hero Product CGI Commercial', clip: 'pop', art: 'product', colour: '#F0803C' },
        { name: 'Blender-Style 3D Hero System', art: 'cgi', colour: '#FFF21A' },
        { name: 'Product UI Ad', art: 'saas', colour: '#6EC1F5' },
      ],
    },
    {
      id: 'ugc',
      name: 'UGC',
      art: 'react',
      colour: '#F27F9B',
      line: 'Creator-style ads for your product.',
      who: 'Brands that need ad-style creator content.',
      give: 'Presenter and product photos',
      get: 'A UGC-style ad, real or AI-cast, with hook variants',
      note: 'Real photos first.',
      styles: [
        { name: 'Real-Footage UGC Edit', art: 'react', colour: '#F27F9B' },
        { name: 'AI-Cast UGC A: Talking Selfie', art: 'behind', colour: '#6EC1F5' },
        { name: 'AI-Cast UGC B: Mirror Selfie', art: 'pop', colour: '#B9A3F0' },
        { name: 'AI-Cast UGC C: Self Demonstration', art: 'split', colour: '#F4F1E4' },
      ],
    },
    {
      id: 'talking-head',
      name: 'Talking Head',
      art: 'behind',
      colour: '#FFF21A',
      line: 'You talking, styled so people keep watching.',
      who: 'Coaches, founders and educators who film themselves.',
      give: 'A cut talking clip',
      get: 'A styled talking-head Reel in the template you choose',
      note: 'Framing, lighting and headroom are checked first.',
      styles: [
        { name: 'Big-Word App Cards', art: 'avatar', colour: '#F0803C' },
        { name: 'Black-Stage Pop-Out', art: 'pop', colour: '#F0503C' },
        { name: 'Chrome Serif Text', art: 'serif', colour: '#C9CCD2' },
        { name: 'Dark Spotlight Text', art: 'spot', colour: '#FFF21A' },
        { name: 'Demo Board Shorts', art: 'board', colour: '#FFF21A' },
        { name: 'Flower Collage Intro', art: 'collage', colour: '#F0803C' },
        { name: 'Giant Text Behind Head', art: 'behind', colour: '#FFF21A' },
        { name: 'Glass UI Graphics', art: 'glass', colour: '#6EC1F5' },
        { name: 'Glowing Keywords', art: 'glow', colour: '#7FD6C2' },
        { name: 'Gradient Backdrop Explainer', art: 'presenter', colour: '#F27F9B' },
        { name: 'Numbered List Overlay', art: 'list', colour: '#B9A3F0' },
        { name: 'Paper Pop-Out', art: 'pop', colour: '#F4F1E4' },
        { name: 'Scrapbook Collage', art: 'collage', colour: '#7FD6C2' },
        { name: 'Split-Screen Whiteboard', art: 'split', colour: '#F4F1E4' },
        { name: 'Stacked Word Captions', art: 'stack', colour: '#F0803C' },
        { name: 'Video-on-Top Reaction', art: 'react', colour: '#6EC1F5' },
      ],
    },
    {
      id: 'ai-avatar-explainer',
      name: 'AI Avatar Explainer',
      art: 'cartoon',
      clip: 'orders',
      colour: '#6EC1F5',
      line: 'An avatar explains your service for you.',
      who: 'Businesses that want to explain a service without filming.',
      give: 'Topic or script, plus avatar and logo',
      get: 'An avatar-presented explainer Reel',
      note: 'The centre of the frame is kept for visuals.',
      styles: [
        { name: 'AI Explainer Content System', clip: 'voice', art: 'cartoon', colour: '#6EC1F5' },
        { name: 'Avatar-Based Kinetic', art: 'avatar', colour: '#FFF21A' },
        { name: 'Avatar World Variants', art: 'cartoon', colour: '#F27F9B' },
        { name: 'Avatar Kinetic', clip: 'orders', art: 'avatar', colour: '#7FD6C2' },
      ],
    },
    {
      id: 'saas-product-explainer',
      name: 'SaaS Product Explainer',
      art: 'saas',
      clip: 'store',
      colour: '#C9CCD2',
      line: 'Your app, shown with its exact screens.',
      who: 'App and SaaS teams, and tool builders.',
      give: 'App screens or a recording, plus your logo',
      get: 'A product demo or promo video',
      note: 'Your screens are used exactly as supplied.',
      styles: [
        { name: 'SaaS Product Demo', clip: 'store', art: 'saas', colour: '#6EC1F5' },
        { name: 'Product Launch Promo', clip: 'supplement', art: 'product', colour: '#F27F9B' },
        { name: 'App Promo Phone', art: 'glass', colour: '#7FD6C2' },
        { name: 'Pricing & Comparison Explainer', art: 'list', colour: '#B9A3F0' },
      ],
    },
    {
      id: 'reference-copier',
      name: 'Reference Copier',
      art: 'ref',
      colour: '#6EC1F5',
      line: 'Saw a Reel you like? Get that style.',
      who: 'Anyone who saw a Reel and wants that style.',
      give: 'The reference Reel and your raw clip',
      get: 'Your content rebuilt in that style system',
      note: 'Never their footage or their script.',
      styles: [
        { name: 'Decode-and-Handoff', art: 'ref', colour: '#6EC1F5' },
        { name: '10-Layer Reference Decode', art: 'board', colour: '#FFF21A' },
      ],
    },
  ];

const LIBRARY_SEED = ALL_DIVISIONS.length;

export const DIVISIONS: Division[] = ALL_DIVISIONS.map((division, i) => ({
  ...division,
  seed: i,
  styles: division.styles
    .filter((style) => !isHidden(style))
    .map((style, j) => ({ ...style, seed: LIBRARY_SEED + i * 5 + j })),
}));
