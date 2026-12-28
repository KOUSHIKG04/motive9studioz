/* Read these in effects and event handlers only: there is no window on the server. */
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export const prefersReducedMotion = () => matchMedia(REDUCED_MOTION).matches;
export const canHover = () => matchMedia('(hover: hover)').matches;
export const isPhone = () => matchMedia('(max-width: 700px)').matches;
