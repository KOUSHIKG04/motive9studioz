'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/button';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'team', label: 'Six jobs' },
  { id: 'styles', label: 'Divisions' },
  { id: 'how', label: 'How it works' },
  { id: 'workflows', label: 'Skill packs' },
  { id: 'faq', label: 'FAQ' },
];

/** The linked section crossing a line 40% down the screen. */
function findCurrentSection() {
  const line = innerHeight * 0.4;
  return LINKS.findLast(({ id }) => {
    const box = document.getElementById(id)!.getBoundingClientRect();
    return box.top < line && box.bottom > line;
  })?.id;
}

export function HeaderBar({ brand }: { brand: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string>();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 20);
      setCurrent(findCurrentSection());
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      // The links are about to be hidden, so the focus goes back to the button.
      if (navRef.current!.contains(document.activeElement)) menuRef.current!.focus();
    };
    addEventListener('keydown', closeOnEscape);
    return () => removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header id="top-bar" className={scrolled ? 'solid' : undefined}>
      {brand}
      <nav ref={navRef} id="nav" aria-label="Main" className={menuOpen ? 'open' : undefined}>
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={id === current ? 'on' : undefined}
            aria-current={id === current ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <ButtonLink look="dark" href="#contact" trackAs="cta_nav">
        Start a video
      </ButtonLink>
      <button
        ref={menuRef}
        id="menu"
        aria-expanded={menuOpen}
        aria-controls="nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>
    </header>
  );
}
