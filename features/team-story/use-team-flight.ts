import { useEffect, type RefObject } from 'react';
import { clamp, mix } from '@/lib/math';

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Where one character stands at first, and where they land in the sentence. */
type Path = { fromX: number; fromY: number; toX: number; toY: number; toScale: number };

/**
 * Ties the sentence and its characters to the scroll position of the pinned section around them:
 * words light up in turn, each character flies into its slot, and at the end they all drop off.
 */
export function useTeamFlight(pinRef: RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const pin = pinRef.current!;
    const section = pin.parentElement!;
    const sentence = pin.querySelector<HTMLElement>('#lit')!;
    const stage = pin.querySelector<HTMLElement>('#fly')!;
    const words = [...sentence.querySelectorAll<HTMLElement>(':scope > span')];
    const slots = words.filter((word) => word.classList.contains('in'));
    const team = [...stage.children] as HTMLElement[];
    let paths: Path[] = [];

    const measure = () => {
      const pinBox = pin.getBoundingClientRect();
      const narrow = pinBox.width < 700;
      const size = narrow ? pinBox.width / 3.1 : Math.min(250, pinBox.width / 6.2);
      stage.style.setProperty('--big', `${size}px`);

      // Close the empty bands above and below the centred sentence.
      const textBox = sentence.getBoundingClientRect();
      const gap = narrow ? 56 : 72;
      section.style.marginTop = `${-Math.max(0, textBox.top - pinBox.top - gap)}px`;
      section.style.marginBottom = `${-Math.max(0, pinBox.bottom - textBox.bottom - gap)}px`;

      paths = slots.map((slot, i) => {
        const box = slot.getBoundingClientRect();
        // One row of seven, or on narrow screens a row of four with three behind them.
        const behind = narrow && i % 2 === 1;
        const perRow = narrow ? (behind ? 3 : 4) : 7;
        const column = narrow ? i >> 1 : i;
        const height = narrow ? (behind ? 1.62 : 0.98) : 1.06;
        return {
          fromX: ((column + 0.5) * pinBox.width) / perRow - size / 2,
          fromY: pinBox.height - size * height,
          toX: box.left - pinBox.left + box.width / 2 - size / 2,
          toY: box.top - pinBox.top + box.height / 2 - size / 2,
          toScale: (box.width * 1.12) / size,
        };
      });
      draw();
    };

    const draw = () => {
      const scrolled = scrollY - section.offsetTop;
      const progress = scrolled / (section.offsetHeight - innerHeight);
      const entrance = (scrolled + innerHeight * 0.75) / (innerHeight * 0.75);
      if (entrance < -0.3 || progress > 1.4) return;

      const wordsRead = clamp((progress - 0.1) / 0.62) * (words.length + 3);
      words.forEach((word, i) => {
        if (word.classList.contains('in')) return;
        word.style.setProperty('--o', String(0.26 + clamp(wordsRead - i) * 0.74));
      });

      team.forEach((member, i) => {
        const path = paths[i];
        const side = i % 2 ? 1 : -1;
        const flight = easeInOut(clamp((wordsRead - words.indexOf(slots[i]) + 5) / 5));
        const arrival = easeOut(clamp(entrance * 1.7 - i * 0.1));
        const exit = clamp((progress - 0.84 - i * 0.012) / 0.16);

        const x = mix(path.fromX, path.toX, flight) + exit * 90 * side;
        const y =
          mix(path.fromY + (1 - arrival) * 460, path.toY, flight) -
          Math.sin(Math.PI * flight) * 110 +
          exit * exit * innerHeight * 1.1 -
          Math.sin(exit * Math.PI) * 60;
        const turn = Math.sin(Math.PI * flight) * -26 * side + exit * 130 * side;
        const scale = mix(1, path.toScale, flight) * (1 + exit * 0.7);

        member.style.transform = `translate(${x}px,${y}px) rotate(${turn}deg) scale(${scale})`;
        member.classList.toggle('idle', flight < 0.02 && arrival > 0.98);
      });
    };

    let active = true;
    measure();
    document.fonts.ready.then(() => active && measure());
    addEventListener('resize', measure);
    addEventListener('scroll', draw, { passive: true });
    return () => {
      active = false;
      removeEventListener('resize', measure);
      removeEventListener('scroll', draw);
      section.style.marginTop = section.style.marginBottom = '';
    };
  }, [pinRef, enabled]);
}
