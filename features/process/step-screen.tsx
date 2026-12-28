'use client';

import type { ReactNode } from 'react';
import { Still } from '@/components/clip';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { clipSrc, stillSrc, type ClipName } from '@/lib/content/films';
import { STEPS } from './steps';

/** Message bubble: white from the studio, dark from the client, or highlighted. */
function Bubble({ look = '', children }: { look?: 'k' | 'h' | ''; children: ReactNode }) {
  return <div className={`bb ${look}`.trim()}>{children}</div>;
}

function Track({ cuts }: { cuts: number[] }) {
  return (
    <div className="trk">
      {cuts.map((width, i) => (
        <i key={i} style={{ flex: width }} />
      ))}
    </div>
  );
}

const VOICE = [20, 55, 80, 45, 90, 60, 30, 70, 95, 50, 75, 40, 85, 60, 35, 72];
/** Quiet where the voice is loud. */
const MUSIC = VOICE.map((height) => 34 - height * 0.25);

function Waveform({ heights }: { heights: number[] }) {
  return (
    <div className="wave">
      {heights.map((height, i) => (
        <i key={i} style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}

type FilmScreenProps = { clip: ClipName; className?: string; children: ReactNode };

function FilmScreen({ clip, className = '', children }: FilmScreenProps) {
  const reducedMotion = useReducedMotion();
  return (
    <>
      <div className={`full ${className}`.trim()}>
        <video
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          src={clipSrc(clip)}
          poster={stillSrc(clip)}
        />
      </div>
      <div className="over">{children}</div>
    </>
  );
}

/** One screen per entry of STEPS, under its title. */
const SCREENS: Record<string, ReactNode> = {
  Send: (
    <>
      <Bubble look="k">I want a Reel for our new product.</Bubble>
      <Bubble look="k">logo.png, product-photos.zip</Bubble>
      <Bubble>Thanks. Here is the style we’d use and what we need from you.</Bubble>
    </>
  ),
  'Direction & Script': (
    <>
      <Bubble look="h">Hook, first seconds</Bubble>
      <Bubble>“Your shelf has one empty spot.”</Bubble>
      <Bubble>Body: what it is and who it helps</Bubble>
      <Bubble>Call to action</Bubble>
      <Bubble look="k">You approve this before we edit</Bubble>
    </>
  ),
  'Shot, Lighting & Composition': (
    <FilmScreen clip="pineapple" className="grade">
      <Bubble>Framing, headroom and light checked</Bubble>
    </FilmScreen>
  ),
  'Pacing & Edit': (
    <>
      <Bubble look="k">Timeline</Bubble>
      <Track cuts={[3, 2, 4, 1, 3]} />
      <Track cuts={[1, 3, 2, 2, 4]} />
      <Track cuts={[5, 1, 2, 3]} />
      <Bubble>Dead air out, best takes in</Bubble>
    </>
  ),
  'Captions, Graphics & Motion': (
    <FilmScreen clip="mango">
      <div className="kin">
        <b>fresh</b> <b>mango</b> <b>poured</b> <b>over</b> <b>ice</b>
      </div>
    </FilmScreen>
  ),
  Sound: (
    <>
      <Bubble look="k">Voice</Bubble>
      <Waveform heights={VOICE} />
      <Bubble look="k">Music, under the voice</Bubble>
      <Waveform heights={MUSIC} />
    </>
  ),
  'Final Check': (
    <>
      <div className="tiles one">
        <Still clip="range" />
      </div>
      <Bubble>Spelling and captions</Bubble>
      <Bubble>Logo letters at zoom</Bubble>
      <Bubble>Safe zones and audio</Bubble>
      <Bubble>Frozen or black frames</Bubble>
      <Bubble look="h">Checked. Ready for your approval.</Bubble>
    </>
  ),
};

/** What the phone shows at each step of the process. */
export const StepScreen = ({ step }: { step: number }) => SCREENS[STEPS[step].title];
