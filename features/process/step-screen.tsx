'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Still } from '@/components/clip';
import { StyleArt } from '@/components/style-art/style-art';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { clipSrc, stillSrc, type ClipName } from '@/lib/content/films';
import { HOUSE_STYLES } from '@/lib/content/styles';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/media-queries';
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

function Score({ value }: { value: number }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const start = performance.now();
    let frame = 0;
    const count = (now: number) => {
      const progress = clamp((now - start) / 1100);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <div className="score">{shown}</div>;
}

const STYLE_CHOICES = [HOUSE_STYLES[0], HOUSE_STYLES[1], HOUSE_STYLES[2], HOUSE_STYLES[5]];
const CHOSEN_STYLE = HOUSE_STYLES[1];

/** One screen per entry of STEPS, under its title. */
const SCREENS: Record<string, ReactNode> = {
  Intake: (
    <>
      <Bubble look="k">I want a reel for our new product.</Bubble>
      <Bubble>Send your logo, colours and deadline.</Bubble>
      <Bubble look="k">logo.png, brand-colours.pdf</Bubble>
      <Bubble look="h">Brand profile created. Budget confirmed first.</Bubble>
    </>
  ),
  Script: (
    <>
      <Bubble look="h">Hook, first 2 seconds</Bubble>
      <Bubble>“Your shelf has one empty spot.”</Bubble>
      <Bubble>Body: what it is and who it helps</Bubble>
      <Bubble>CTA: comment a keyword</Bubble>
      <Bubble look="k">Every claim checked for a source</Bubble>
    </>
  ),
  Style: (
    <div className="picks">
      {STYLE_CHOICES.map((style) => (
        <div key={style.name} className={style === CHOSEN_STYLE ? 'chosen' : undefined}>
          <StyleArt preview={style} />
        </div>
      ))}
    </div>
  ),
  Assets: (
    <>
      <Bubble look="k">Scene 2 asset pack</Bubble>
      <div className="tiles">
        <Still clip="mango" />
        <Still clip="orange" />
        <Still clip="pineapple" />
      </div>
      <Bubble>Your logo, layered as supplied</Bubble>
      <Bubble>Product cut-out</Bubble>
      <Bubble>Licensed stock</Bubble>
      <Bubble look="h">Saved to the library for next time</Bubble>
    </>
  ),
  Edit: (
    <>
      <Bubble look="k">Timeline</Bubble>
      <Track cuts={[3, 2, 4, 1, 3]} />
      <Track cuts={[1, 3, 2, 2, 4]} />
      <Track cuts={[5, 1, 2, 3]} />
      <Bubble>Something changes on screen every 0.5 to 1.5 seconds.</Bubble>
    </>
  ),
  Captions: (
    <FilmScreen clip="mango">
      <div className="kin">
        <b>fresh</b> <b>mango</b> <b>poured</b> <b>over</b> <b>ice</b>
      </div>
    </FilmScreen>
  ),
  'Voice and music': (
    <>
      <Bubble look="k">Voice</Bubble>
      <Waveform heights={VOICE} />
      <Bubble look="k">Music, ducked under voice</Bubble>
      <Waveform heights={MUSIC} />
      <Bubble>Gaps trimmed</Bubble>
    </>
  ),
  'Lighting and colour': (
    <FilmScreen clip="pineapple" className="grade">
      <Bubble>Key, fill and rim light set</Bubble>
    </FilmScreen>
  ),
  'Brand theme': (
    <FilmScreen clip="trio">
      <div className="sw">
        <i style={{ background: '#FFF21A', border: '3px solid #171717' }} />
        <i style={{ background: '#171717' }} />
        <i style={{ background: '#fff' }} />
      </div>
    </FilmScreen>
  ),
  'Quality control': (
    <>
      <div>Pass mark</div>
      <Score value={92} />
      <Bubble>Logo letters at zoom</Bubble>
      <Bubble>Captions and spelling</Bubble>
      <Bubble>Audio levels and gaps</Bubble>
      <Bubble>Brand colours</Bubble>
    </>
  ),
  Delivery: (
    <>
      <div className="tiles one">
        <Still clip="range" />
      </div>
      <Bubble look="h">Your delivery pack</Bubble>
      <Bubble>HD video, 1080×1920</Bubble>
      <Bubble>Cover frame</Bubble>
      <Bubble>Caption and hashtags</Bubble>
      <Bubble>Posting guidance</Bubble>
    </>
  ),
};

/** What the phone shows at each step of the process. */
export const StepScreen = ({ step }: { step: number }) => SCREENS[STEPS[step].title];
