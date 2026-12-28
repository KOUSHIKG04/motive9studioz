'use client';

import type { ReactNode } from 'react';
import { useEnquiry, type VideoGoal } from './enquiry-provider';

type Props = {
  styleName: string;
  goal?: VideoGoal;
  className?: string;
  'aria-label'?: string;
  children: ReactNode;
};

export function ChooseStyleButton({ styleName, goal, className = 'mk', ...props }: Props) {
  const { chooseStyle } = useEnquiry();
  return <button className={className} onClick={() => chooseStyle(styleName, goal)} {...props} />;
}
