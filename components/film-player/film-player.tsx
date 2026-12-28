'use client';

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { track } from '@/lib/analytics';
import { getFilm, stillSrc, type Film, type FilmId } from '@/lib/content/films';
import './film-player.css';

const OpenFilmContext = createContext<((id: FilmId) => void) | null>(null);

/** Returns a function that plays a film, with sound, in the pop-up player. */
export function useOpenFilm() {
  const openFilm = use(OpenFilmContext);
  if (!openFilm) throw new Error('useOpenFilm needs a FilmPlayerProvider above it');
  return openFilm;
}

export function FilmPlayerProvider({ children }: { children: ReactNode }) {
  const [film, setFilm] = useState<Film | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openFilm = useCallback((id: FilmId) => {
    setFilm(getFilm(id));
    track('film_open', id);
  }, []);

  useEffect(() => {
    if (!film) return;
    const video = videoRef.current!;
    dialogRef.current!.showModal();
    video.play().catch(() => {});
    return () => {
      video.pause();
      video.load(); // the source is gone by now, so this stops the download
    };
  }, [film]);

  return (
    <OpenFilmContext value={openFilm}>
      {children}
      <dialog
        ref={dialogRef}
        id="player"
        aria-label={film?.name ?? 'Film player'}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        onClose={() => setFilm(null)}
      >
        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          src={film?.src}
          poster={film ? stillSrc(film.clip) : undefined}
        />
        <button id="shut" onClick={() => dialogRef.current!.close()}>
          Close
        </button>
      </dialog>
    </OpenFilmContext>
  );
}
