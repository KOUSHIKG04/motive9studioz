import Image from 'next/image';
import type { JobId } from '@/lib/content/jobs';

type Props = {
  id: JobId;
  className?: string;
  /** Loads the picture at once instead of when it comes near the screen. */
  eager?: boolean;
};

/** The character that stands for one of the six jobs. Decorative, so it is hidden from screen readers. */
export function Character({ id, className = '', eager = false }: Props) {
  return (
    <Image
      className={`puff ${className}`.trim()}
      src={`/assets/team/${id}.webp`}
      alt=""
      width={640}
      height={640}
      loading={eager ? 'eager' : 'lazy'}
      draggable={false}
    />
  );
}
