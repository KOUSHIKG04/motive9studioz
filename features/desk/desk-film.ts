import type { AgentId } from '@/lib/content/agents';
import { getFilm, type ClipName } from '@/lib/content/films';

/**
 * The film on the editing desk. Cuts, captions and sound levels were measured from the Bevazza
 * film: measure them again if the film changes. Times are in seconds.
 */
export const DESK_FILM = {
  src: getFilm('bevazza').src,
  length: 20.01,
  brief: 'Make a CGI product film for our drink range. Vertical, fast, end on the line-up.',
};

type Shot = { start: number; end: number; clip: ClipName };
export const SHOTS: Shot[] = [
  { start: 0, end: 4, clip: 'guava' },
  { start: 4, end: 9, clip: 'pop' },
  { start: 9, end: 10.45, clip: 'guava' },
  { start: 10.45, end: 11.9, clip: 'strawberry' },
  { start: 11.9, end: 13.43, clip: 'strawberry' },
  { start: 13.43, end: 15, clip: 'blueberry' },
  { start: 15, end: 20.01, clip: 'range' },
];

type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 2.4, end: 4, text: 'Meet Bevazza' },
  { start: 7, end: 9, text: 'Made to pop' },
  { start: 9.4, end: 10.45, text: 'Chilli guava' },
  { start: 10.6, end: 11.9, text: 'Strawberry' },
  { start: 11.9, end: 13.43, text: 'Cranberry' },
  { start: 13.43, end: 15, text: 'Blueberry' },
  { start: 16, end: 17, text: 'Zero alcohol' },
  { start: 17, end: 18, text: 'Full vibe' },
  { start: 18, end: 20.01, text: 'Bevazza' },
];

/** Loudness in percent, evenly spaced over the film. */
// prettier-ignore
export const SOUND_LEVELS = [
  4, 22, 100, 88, 54, 72, 72, 55, 74, 84, 71, 57, 18, 3, 3, 25, 16, 83,
  73, 67, 80, 69, 95, 78, 28, 66, 58, 68, 30, 34, 10, 9, 6, 30, 74, 74,
  32, 10, 31, 53, 81, 22, 17, 34, 61, 69, 23, 12, 22, 77, 59, 16, 17, 8,
  3, 28, 28, 66, 96, 53, 29, 26, 79, 55, 19, 55, 70, 20, 20, 15, 8, 3,
];

export const JOBS: { agent: AgentId; text: string }[] = [
  { agent: 'analyser', text: 'Plans seven shots' },
  { agent: 'stockist', text: 'Preps cans, fruit and splash' },
  { agent: 'editor', text: 'Cuts to the beat' },
  { agent: 'specialist', text: 'Sets every caption' },
  { agent: 'media', text: 'Mixes music and effects' },
  { agent: 'qc', text: 'Checks the final frame' },
];

export const FACTS = [
  { label: 'Format', value: '720 × 1280' },
  { label: 'Length', value: '20 seconds' },
  { label: 'Shots', value: '7' },
  { label: 'Average shot', value: '2.9 seconds' },
  { label: 'Captions', value: '9' },
  { label: 'Frame rate', value: '30 fps' },
];

export const COLOURS = ['#C0CF9A', '#E9495E', '#820019', '#38027D', '#AC1435'];
