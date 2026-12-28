'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { stillSrc } from '@/lib/content/films';
import { clamp } from '@/lib/math';
import { CAPTIONS, DESK_FILM, SHOTS, SOUND_LEVELS } from './desk-film';

type Span = { start: number; end: number };

const { length } = DESK_FILM;
const percent = (seconds: number) => `${(seconds / length) * 100}%`;
const place = ({ start, end }: Span) => ({ left: percent(start), width: percent(end - start) });
const indexAt = (spans: Span[], time: number) =>
  spans.findIndex(({ start, end }) => time >= start && time < end);

type Props = {
  /** While true, the timeline follows the film frame by frame. */
  running: boolean;
  getTime: () => number;
  seek: (time: number) => void;
};

/** Shots, captions and sound of the film. Press or drag along it to move through the film. */
export function Timeline({ running, getTime, seek }: Props) {
  const laneRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLElement>(null);
  const scrubbing = useRef(false);
  const [shot, setShot] = useState(-1);
  const [caption, setCaption] = useState(-1);
  const [soundBars, setSoundBars] = useState(0);

  const paint = useCallback(() => {
    const time = getTime();
    const lane = laneRef.current!;
    const x = lane.offsetLeft + (lane.offsetWidth * time) / length;
    playheadRef.current!.style.transform = `translateX(${x}px)`;
    setShot(indexAt(SHOTS, time));
    setCaption(indexAt(CAPTIONS, time));
    setSoundBars(Math.ceil((time / length) * SOUND_LEVELS.length));
  }, [getTime]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const loop = () => {
      paint();
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [running, paint]);

  const scrubTo = useCallback(
    (clientX: number) => {
      const lane = laneRef.current!.getBoundingClientRect();
      seek(clamp((clientX - lane.left) / lane.width) * (length - 0.1));
      paint();
    },
    [seek, paint],
  );

  // On the window, so that a drag carries on when the pointer leaves the timeline.
  useEffect(() => {
    const move = (event: PointerEvent) => scrubbing.current && scrubTo(event.clientX);
    const stop = () => {
      scrubbing.current = false;
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', stop);
    addEventListener('pointercancel', stop);
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', stop);
      removeEventListener('pointercancel', stop);
    };
  }, [scrubTo]);

  return (
    <div
      className="tl"
      id="tl"
      onPointerDown={(event) => {
        scrubbing.current = true;
        scrubTo(event.clientX);
      }}
    >
      <b>Shots</b>
      <div ref={laneRef} className="lane shots">
        {SHOTS.map((item, i) => (
          <i
            key={item.start}
            className={i === shot ? 'on' : undefined}
            style={{ ...place(item), backgroundImage: `url(${stillSrc(item.clip)})` }}
          />
        ))}
      </div>
      <b>Captions</b>
      <div className="lane caps2">
        {CAPTIONS.map((item, i) => (
          <i key={item.start} className={i === caption ? 'on' : undefined} style={place(item)}>
            <span>{item.text}</span>
          </i>
        ))}
      </div>
      <b>Sound</b>
      <div className="lane snd">
        {SOUND_LEVELS.map((level, i) => (
          <i
            key={i}
            className={i < soundBars ? 'on' : undefined}
            style={{ height: `${Math.max(4, level)}%` }}
          />
        ))}
      </div>
      <i ref={playheadRef} id="ph" />
    </div>
  );
}
