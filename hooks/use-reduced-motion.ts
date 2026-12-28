import { useSyncExternalStore } from 'react';
import { prefersReducedMotion, REDUCED_MOTION } from '@/lib/media-queries';

function subscribe(onChange: () => void) {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** For markup that differs under reduced motion. The server renders the full-motion version. */
export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
