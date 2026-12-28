'use client';

import { Character } from '@/components/character';
import { UNDECIDED, useEnquiry } from '@/components/enquiry/enquiry-provider';
import { Reveal } from '@/components/motion/reveal';
import { USE_CASES } from './cases';

export function CaseList() {
  const { choose } = useEnquiry();
  return (
    <div id="cases">
      {USE_CASES.map(({ title, text, division, job }, i) => (
        <Reveal
          as="button"
          key={title}
          className="cs"
          index={i}
          onClick={() => choose({ division: division ?? UNDECIDED })}
        >
          <Character id={job} />
          <b>{title}</b>
          <span>{text}</span>
          <u>Make mine</u>
        </Reveal>
      ))}
    </div>
  );
}
