'use client';

import type { ComponentProps, PointerEvent } from 'react';
import { pointerMotionAllowed } from '@/components/motion/tilt';
import { track } from '@/lib/analytics';

/** Buttons are pulled a little towards the pointer. */
const pull = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!pointerMotionAllowed()) return;
    const button = event.currentTarget;
    const box = button.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * 0.16;
    const y = (event.clientY - box.top - box.height / 2) * 0.24;
    button.style.translate = `${x}px ${y}px`;
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.translate = '';
  },
};

type Look = 'dark' | 'yellow' | 'pale' | 'line';

export function Button({
  look,
  className = '',
  ...props
}: { look: Look } & ComponentProps<'button'>) {
  return <button className={`btn ${look} ${className}`.trim()} {...pull} {...props} />;
}

/** A link that reports its clicks under the name given in trackAs. */
export function TrackedLink({ trackAs, ...props }: { trackAs?: string } & ComponentProps<'a'>) {
  return <a onClick={trackAs ? () => track('cta_click', trackAs) : undefined} {...props} />;
}

export function ButtonLink({
  look,
  ...props
}: { look: Look } & Omit<ComponentProps<typeof TrackedLink>, 'className'>) {
  return <TrackedLink className={`btn ${look}`} {...pull} {...props} />;
}
