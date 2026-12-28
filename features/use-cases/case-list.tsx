'use client';

import { Character } from '@/components/character';
import { useEnquiry } from '@/components/enquiry/enquiry-provider';
import { Reveal } from '@/components/motion/reveal';
import { USE_CASES } from './cases';

export function CaseList() {
  const { chooseStyle } = useEnquiry();
  return (
    <div id="cases">
      {USE_CASES.map(({ title, text, styleName, agent }, i) => (
        <Reveal
          as="button"
          key={title}
          className="cs"
          index={i}
          onClick={() => chooseStyle(styleName)}
        >
          <Character id={agent} />
          <b>{title}</b>
          <span>{text}</span>
          <u>Make mine</u>
        </Reveal>
      ))}
    </div>
  );
}
