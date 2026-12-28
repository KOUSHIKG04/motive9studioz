'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Character } from '@/components/character';
import { Still } from '@/components/clip';
import { LeanCharacter } from '@/components/motion/lean-character';
import type { ClipName } from '@/lib/content/films';
import { clamp } from '@/lib/math';
import { StepScreen } from './step-screen';
import { STEPS } from './steps';

/** Stills on the blurred phones either side: each step shows its neighbours' stills. */
const PEEKS: ClipName[] = [
  'mango',
  'pop',
  'pineapple',
  'strawberry',
  'orange',
  'guava',
  'trio',
  'blueberry',
  'range',
];
const peekAt = (step: number) => PEEKS[(step + PEEKS.length) % PEEKS.length];

function stepClass(i: number, current: number) {
  if (i === current) return 'on';
  return i < current ? 'past' : undefined;
}

/** Tall section with its content pinned. Scrolling through it steps through the process. */
export function ProcessStage({ heading }: { heading: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current!;
      const distance = Math.max(1, section.offsetHeight - innerHeight);
      const progress = clamp((scrollY - section.offsetTop) / distance, 0, 0.999);
      setCurrent(Math.floor(progress * STEPS.length));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  function goTo(step: number) {
    const section = sectionRef.current!;
    // Small screens show the steps as a plain list, with nothing to scroll through.
    if (section.offsetHeight <= innerHeight * 3) return;
    const distance = section.offsetHeight - innerHeight;
    scrollTo({ top: section.offsetTop + (distance * (step + 0.5)) / STEPS.length });
  }

  return (
    <section ref={sectionRef} id="how" className="how">
      <div className="howpin">
        <div className="stage">
          <div className="steps">
            {heading}
            <ol id="steps">
              {STEPS.map(({ agent, title, text }, i) => (
                <li key={title} className={stepClass(i, current)} onClick={() => goTo(i)}>
                  <Character id={agent} />
                  <button>{title}</button>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="phonebox">
            <div className="peek gl1">
              {current > 0 && <Still key={current} clip={peekAt(current - 1)} />}
            </div>
            <div className="peek gl2">
              {current < STEPS.length - 1 && <Still key={current} clip={peekAt(current + 1)} />}
            </div>
            <div className="phone">
              {/* The key replays the entrance of everything on the screen at each step. */}
              <div key={current} id="screen">
                <StepScreen step={current} />
              </div>
            </div>
            <LeanCharacter className="guide" agent={STEPS[current].agent} />
          </div>
        </div>
      </div>
    </section>
  );
}
