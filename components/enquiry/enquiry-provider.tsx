'use client';

import { createContext, use, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';

export const VIDEO_GOALS = [
  'Sell',
  'Explain',
  'Edit my footage',
  'Copy a reference',
  'AI presenter',
  'Other',
] as const;
export type VideoGoal = (typeof VIDEO_GOALS)[number];

export const UNDECIDED_STYLE = 'Help me choose';

/** Styles that already say what the video is for. */
const GOAL_BY_STYLE: Record<string, VideoGoal> = {
  'Reference Copier': 'Copy a reference',
  'Raw Video Editor': 'Edit my footage',
  'UGC / Product Ad': 'Sell',
  'NOT REAL Presenter': 'AI presenter',
};

function useEnquiryState() {
  const [style, setStyle] = useState(UNDECIDED_STYLE);
  const [goal, setGoal] = useState<VideoGoal>('Sell');
  /** The finished WhatsApp message, or null while the form is being filled in. */
  const [brief, setBrief] = useState<string | null>(null);

  /** Carries a style picked anywhere on the page into the enquiry form, and goes there. */
  function chooseStyle(name: string, wantedGoal?: VideoGoal) {
    const nextGoal = wantedGoal ?? GOAL_BY_STYLE[name];
    setStyle(name);
    if (nextGoal) setGoal(nextGoal);
    setBrief(null);
    document.getElementById('contact')!.scrollIntoView();
    track('style_click', name);
  }

  return { style, setStyle, goal, setGoal, brief, setBrief, chooseStyle };
}

const EnquiryContext = createContext<ReturnType<typeof useEnquiryState> | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  return <EnquiryContext value={useEnquiryState()}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const enquiry = use(EnquiryContext);
  if (!enquiry) throw new Error('useEnquiry needs an EnquiryProvider above it');
  return enquiry;
}
