import type { AgentId } from './agents';

/** Short silent loops in public/assets/work. Each c-name.mp4 has a still c-name.webp. */
export type ClipName =
  | 'pop'
  | 'mango'
  | 'strawberry'
  | 'pineapple'
  | 'blueberry'
  | 'orange'
  | 'guava'
  | 'trio'
  | 'range'
  | 'kebabz'
  | 'cafffee'
  | 'voice'
  | 'supplement'
  | 'store'
  | 'orders'
  | 'idea';

export const stillSrc = (clip: ClipName) => `/assets/work/c-${clip}.webp`;
export const clipSrc = (clip: ClipName) => `/assets/work/c-${clip}.mp4`;

export type FilmId =
  | 'kebabz'
  | 'voice'
  | 'cafffee'
  | 'supplement'
  | 'bevazza'
  | 'store'
  | 'orders'
  | 'idea'
  | 'fresco1';

export type Film = {
  id: FilmId;
  name: string;
  text: string;
  src: string;
  /** Loop and still that stand in for the full film. */
  clip: ClipName;
  /** Character standing on top of the film card. */
  host: AgentId;
};

/**
 * Full films with sound, each in a different style. The hero ring shows all of them, and the films
 * section the first six.
 */
export const FILMS: Film[] = [
  {
    id: 'kebabz',
    name: 'Le Kebabz',
    text: 'A cinematic food story with word-by-word captions.',
    src: '/assets/work/kebabz.mp4',
    clip: 'kebabz',
    host: 'light',
  },
  {
    id: 'voice',
    name: 'Meet your voice agent',
    text: 'A cartoon presenter with drawn icons and big titles.',
    src: '/assets/work/voice.mp4',
    clip: 'voice',
    host: 'narrator',
  },
  {
    id: 'cafffee',
    name: 'Cafffeé cold latte',
    text: 'Loud colour sets with giant type behind the can.',
    src: '/assets/work/cafffee.mp4',
    clip: 'cafffee',
    host: 'editor',
  },
  {
    id: 'supplement',
    name: 'Gods Plan Supplement',
    text: 'A dark, gold-lit promo for an online store.',
    src: '/assets/work/supplement.mp4',
    clip: 'supplement',
    host: 'stockist',
  },
  {
    id: 'bevazza',
    name: 'Bevazza',
    text: 'Four flavours, one splash each, one line-up.',
    src: '/assets/work/bevazza.mp4',
    clip: 'pop',
    host: 'stylist',
  },
  {
    id: 'store',
    name: 'A store that sells',
    text: 'Dark motion graphics with phones and big numbers.',
    src: '/assets/work/store.mp4',
    clip: 'store',
    host: 'media',
  },
  {
    id: 'orders',
    name: 'Orders lost in chat',
    text: 'A cartoon presenter with pop-in app cards.',
    src: '/assets/work/orders.mp4',
    clip: 'orders',
    host: 'specialist',
  },
  {
    id: 'idea',
    name: 'This is enough to start',
    text: 'Clean 3D shapes and paper notes on grey.',
    src: '/assets/work/idea.mp4',
    clip: 'idea',
    host: 'analyser',
  },
  {
    id: 'fresco1',
    name: 'Fresco Mango and Orange',
    text: 'Fruit breaks apart and lands as the finished cup.',
    src: '/assets/work/fresco1.mp4',
    clip: 'mango',
    host: 'producer',
  },
];

export const getFilm = (id: FilmId) => FILMS.find((film) => film.id === id)!;
