import Image from 'next/image';
import { getAgent, type AgentId } from '@/lib/content/agents';

type Props = {
  id: AgentId;
  className?: string;
  /** Loads the picture at once instead of when it comes near the screen. */
  eager?: boolean;
};

/** One of the studio characters. Decorative, so it is hidden from screen readers. */
export function Character({ id, className = '', eager = false }: Props) {
  return (
    <Image
      className={`puff ${className}`.trim()}
      src={`/assets/team/${getAgent(id).image}.webp`}
      alt=""
      width={640}
      height={640}
      loading={eager ? 'eager' : 'lazy'}
      draggable={false}
    />
  );
}
