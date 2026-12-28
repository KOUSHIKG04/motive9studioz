'use client';

import { createContext, use, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';

/** The two offers: we edit it, or they edit with a skill pack. */
export const WANTS = ['Editing done for me', 'To ask about a skill pack'] as const;
export type Want = (typeof WANTS)[number];
export const [WANTS_EDITING, WANTS_PACK] = WANTS;

export const UNDECIDED = 'Not sure yet';

export type Choice = {
  /** Division name from lib/content/styles.ts. */
  division?: string;
  style?: string;
  want?: Want;
};

function useEnquiryState() {
  const [division, setDivision] = useState(UNDECIDED);
  const [style, setStyle] = useState('');
  const [want, setWant] = useState<Want>(WANTS_EDITING);
  /** The finished WhatsApp message, or null while the form is being filled in. */
  const [brief, setBrief] = useState<string | null>(null);

  /** Carries a choice made anywhere on the page into the enquiry form, and goes there. */
  function choose(choice: Choice) {
    const nextWant = choice.want ?? WANTS_EDITING;
    if (choice.division) {
      setDivision(choice.division);
      setStyle(choice.style ?? '');
    }
    setWant(nextWant);
    setBrief(null);
    document.getElementById('contact')!.scrollIntoView();
    track(nextWant === WANTS_PACK ? 'pack_interest' : 'client_start', choice.division ?? '');
  }

  return { division, setDivision, style, setStyle, want, setWant, brief, setBrief, choose };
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
