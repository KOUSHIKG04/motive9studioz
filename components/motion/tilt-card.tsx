'use client';

import type { ReactNode } from 'react';
import { tiltHandlers } from './tilt';

type Props = { degrees: number; id?: string; className?: string; children: ReactNode };

export function TiltCard({ degrees, children, ...props }: Props) {
  return (
    <div {...props} {...tiltHandlers(degrees)}>
      {children}
    </div>
  );
}
