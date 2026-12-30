import Image from 'next/image';
import { LiveEyes } from '@/components/live-eyes/live-eyes';
import type { JobId } from '@/lib/content/jobs';

const WIDTH = 1900;
const HEIGHTS = { six: 712, 'six-labelled': 850 };

/** Where each character's own picture sits in the group picture: left, top and size in pixels. */
const PLACES: [JobId, left: number, top: number, size: number][] = [
  ['direction', -81.5, 77.2, 601.6],
  ['shot', 282.4, 210.9, 464],
  ['pacing', 541.1, 161.5, 528],
  ['captions', 836.8, 176.1, 508.8],
  ['sound', 1137.1, 172.5, 502.4],
  ['check', 1495.8, 274.3, 419.2],
];

type Props = { picture: keyof typeof HEIGHTS; className: string; alt: string };

/** The six characters in one row. Their eyes are alive, as on the single characters. */
export function TeamPicture({ picture, className, alt }: Props) {
  const height = HEIGHTS[picture];
  return (
    <div className={`teampic ${className}`}>
      <Image src={`/assets/team/body/${picture}.webp`} alt={alt} width={WIDTH} height={height} />
      {PLACES.map(([job, left, top, size]) => (
        <LiveEyes
          key={job}
          job={job}
          style={{
            right: 'auto',
            bottom: 'auto',
            left: `${(left / WIDTH) * 100}%`,
            // The top margin, unlike top, is measured against the width, which a cropped picture keeps.
            top: 0,
            marginTop: `${(top / WIDTH) * 100}%`,
            width: `${(size / WIDTH) * 100}%`,
            aspectRatio: 1,
          }}
        />
      ))}
    </div>
  );
}
