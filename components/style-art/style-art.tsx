import type { ReactNode } from 'react';
import { Character } from '@/components/character';
import { Still } from '@/components/clip';
import { LoopClip } from '@/components/loop-clip';
import type { JobId } from '@/lib/content/jobs';
import type { ClipName } from '@/lib/content/films';
import type { ArtKind, StylePreview } from '@/lib/content/styles';
import './style-art.css';

const TALENT: JobId[] = ['sound', 'captions', 'shot', 'pacing', 'direction', 'check'];
const FOOTAGE: ClipName[] = [
  'mango',
  'kebabz',
  'pineapple',
  'strawberry',
  'orange',
  'cafffee',
  'trio',
  'blueberry',
  'range',
];

function Backdrop({
  dark,
  className = '',
  colour,
}: {
  dark?: boolean;
  className?: string;
  colour?: string;
}) {
  return (
    <i
      className={`set${dark ? ' dk' : ''} ${className}`.trim()}
      style={colour ? { '--c': colour } : undefined}
    />
  );
}

function StackedWords({ words }: { words: string[] }) {
  return (
    <span className="wds">
      {words.map((word, i) => (
        <b key={i} style={{ '--i': i }}>
          {word}
        </b>
      ))}
    </span>
  );
}

type Ingredients = {
  /** The character in front of the camera. */
  talent: ReactNode;
  /** The product footage. */
  clip: ClipName;
};

/** Each style is real footage and character renders with the style drawn on top. */
const DRAWINGS: Record<ArtKind, (ingredients: Ingredients) => ReactNode> = {
  avatar: ({ talent, clip }) => (
    <>
      <Still clip={clip} />
      <span className="corner">{talent}</span>
      <StackedWords words={['word', 'by', 'word']} />
    </>
  ),
  product: ({ clip }) => (
    <>
      <Still clip={clip} className="zoom" />
      <span className="pillcap">Meet the new one</span>
    </>
  ),
  cgi: ({ clip }) => (
    <>
      <Backdrop dark className="grid" />
      <b className="mega">
        MOVE
        <br />
        MOVE
        <br />
        MOVE
      </b>
      <span className="float3d">
        <Still clip={clip} />
      </span>
    </>
  ),
  cartoon: ({ talent }) => (
    <>
      <Backdrop />
      <span className="say">But is it worth it?</span>
      {talent}
    </>
  ),
  presenter: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <span className="lower">
        <b>Your presenter</b>AI narrator
      </span>
    </>
  ),
  collage: ({ talent, clip }) => (
    <>
      <i className="paper" />
      <span className="cutA">
        <Still clip={clip} />
      </span>
      <span className="cutB">
        <Still clip={clip} />
      </span>
      <span className="stick">{talent}</span>
      <i className="tape" />
    </>
  ),
  behind: ({ talent }) => (
    <>
      <Backdrop />
      <b className="mega solid">
        BIG
        <br />
        IDEA
      </b>
      {talent}
    </>
  ),
  glass: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <span className="gl g1">
        <b>Reach</b>
        <i />
        <i />
      </span>
      <span className="gl g2">
        <b>Saved</b>
        <i />
      </span>
    </>
  ),
  stack: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <StackedWords words={['say', 'less', 'show', 'more']} />
    </>
  ),
  glow: ({ talent }) => (
    <>
      <Backdrop dark />
      {talent}
      <b className="glow">keyword</b>
    </>
  ),
  serif: ({ clip }) => (
    <>
      <Still clip={clip} className="dim" />
      <b className="serif">
        The
        <br />
        classic
      </b>
    </>
  ),
  spot: ({ talent }) => (
    <>
      <Backdrop dark />
      <i className="cone" />
      {talent}
      <b className="under">Watch this.</b>
    </>
  ),
  split: ({ talent }) => (
    <>
      <span className="half paperb">
        <svg viewBox="0 0 100 80">
          <path d="M10 66H92M10 66V10M16 58 38 40l16 8 32-34" />
        </svg>
      </span>
      <span className="half bot">
        <Backdrop />
        {talent}
      </span>
    </>
  ),
  list: ({ talent }) => (
    <>
      <Backdrop />
      {talent}
      <span className="ol">
        <b>
          1<em>Hook</em>
        </b>
        <b>
          2<em>Proof</em>
        </b>
        <b>
          3<em>Ask</em>
        </b>
      </span>
    </>
  ),
  pop: ({ talent, clip }) => (
    <>
      <Backdrop dark />
      <span className="frame">
        <Still clip={clip} />
      </span>
      {talent}
    </>
  ),
  react: ({ talent, clip }) => (
    <>
      <span className="half">
        <Still clip={clip} />
      </span>
      <span className="half bot">
        <Backdrop />
        {talent}
      </span>
    </>
  ),
  board: ({ talent, clip }) => (
    <>
      <i className="cork" />
      <span className="pin p1">
        <Still clip={clip} />
      </span>
      <span className="pin p2">{talent}</span>
    </>
  ),
  wide: ({ clip }) => (
    <>
      <Still clip={clip} className="blur" />
      <span className="wide">
        <Still clip={clip} />
      </span>
      <span className="cap2">16:9 to 9:16</span>
    </>
  ),
  saas: ({ clip }) => (
    <>
      <Backdrop />
      <span className="ui">
        <i />
        <i />
        <i />
        <em />
        <em />
        <em />
      </span>
      <span className="uic">
        <Still clip={clip} />
      </span>
    </>
  ),
  land: ({ clip }) => (
    <>
      <Still clip={clip} className="zoom" />
      <i className="bars" />
    </>
  ),
  news: ({ clip }) => (
    <>
      <Still clip={clip} />
      <span className="news">
        <b>JUST IN</b>New feature, explained
      </span>
    </>
  ),
  podcast: () => (
    <>
      <span className="half">
        <Backdrop colour="#6b5a86" />
        <Character id="shot" className="tal" />
      </span>
      <span className="half bot">
        <Backdrop colour="#3f7a6c" />
        <Character id="sound" className="tal" />
      </span>
      <span className="mic">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    </>
  ),
  ref: () => (
    <>
      <Backdrop dark />
      <span className="dup a">
        <Still clip="orange" />
      </span>
      <span className="dup b">
        <Still clip="mango" />
      </span>
      <b className="to">same style, your product</b>
    </>
  ),
  zip: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="sh" src="/assets/pack/pack-2.webp" alt="" loading="lazy" />
  ),
  path: () => (
    <>
      <Backdrop dark className="grid" />
      <b className="folder">
        .claude
        <br />
        \skills\
      </b>
      <span className="pillcap">unzip here</span>
    </>
  ),
  ask: () => (
    <>
      <Backdrop />
      <span className="say">Use dark-spotlight-text style. Here is my clip.</span>
      <span className="lower">
        <b>Cut list first</b>Approve it, then render
      </span>
    </>
  ),
  raw: ({ clip }) => (
    <>
      <Still clip={clip} />
      <span className="flat">
        <Still clip={clip} />
      </span>
      <i className="wipe" />
      <span className="cap2">raw to finished</span>
    </>
  ),
};

/** Small vertical preview of a video style. */
export function StyleArt({ preview }: { preview: StylePreview }) {
  const { art, colour, seed } = preview;
  if (preview.clip) {
    return (
      <span className="art">
        <LoopClip clip={preview.clip} />
      </span>
    );
  }
  const talent = <Character id={TALENT[seed % TALENT.length]} className="tal" />;
  const clip = FOOTAGE[(seed * 2 + Math.floor(seed / 9)) % 9];

  return (
    <span className={`art k-${art}`} style={{ '--c': colour }} aria-hidden="true">
      {DRAWINGS[art]({ talent, clip })}
    </span>
  );
}
