'use client';

import { useEffect, useRef, useState } from 'react';
import { useEnquiry } from '@/components/enquiry/enquiry-provider';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE } from '@/lib/site';

const COPY_LABEL = 'Copy message';

/** Takes the place of the form once the brief is written. */
export function BriefReady() {
  const { brief, setBrief } = useEnquiry();
  const panelRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLPreElement>(null);
  const resetTimer = useRef<number>(undefined);
  const [copyLabel, setCopyLabel] = useState(COPY_LABEL);

  useEffect(() => {
    if (brief !== null) panelRef.current!.focus();
  }, [brief]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief!);
      setCopyLabel('Copied');
    } catch {
      getSelection()!.selectAllChildren(messageRef.current!);
      setCopyLabel('Selected, press copy');
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyLabel(COPY_LABEL), 2000);
  }

  return (
    <div ref={panelRef} id="done" hidden={brief === null} tabIndex={-1}>
      <h3>Your message is ready.</h3>
      <pre ref={messageRef} id="msg">
        {brief}
      </pre>
      <p className="ctas">
        <ButtonLink
          look="yellow"
          target="_blank"
          rel="noopener"
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(brief ?? '')}`}
        >
          Open in WhatsApp
        </ButtonLink>
        <Button look="line" type="button" onClick={copy}>
          {copyLabel}
        </Button>
        <Button look="line" type="button" onClick={() => setBrief(null)}>
          Edit
        </Button>
      </p>
    </div>
  );
}
