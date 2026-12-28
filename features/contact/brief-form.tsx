'use client';

import { useState, type SubmitEvent } from 'react';
import {
  UNDECIDED_STYLE,
  useEnquiry,
  VIDEO_GOALS,
  type VideoGoal,
} from '@/components/enquiry/enquiry-provider';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';
import { HOUSE_STYLES, LIBRARY_GROUPS, LIBRARY_STYLES, WORKFLOWS } from '@/lib/content/styles';
import { findProblems, readBrief, writeBrief, type BriefField } from './brief';

const STYLE_OPTIONS = [
  { label: 'House styles', styles: HOUSE_STYLES },
  ...LIBRARY_GROUPS.map((group) => ({
    label: group,
    styles: LIBRARY_STYLES.filter((style) => style.group === group),
  })),
  { label: 'Workflows', styles: WORKFLOWS },
];

export function BriefForm() {
  const { style, setStyle, goal, setGoal, brief, setBrief } = useEnquiry();
  const [problems, setProblems] = useState<ReturnType<typeof findProblems>>([]);
  const isInvalid = (field: BriefField) => problems.some((problem) => problem.field === field);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readBrief(form);
    const found = findProblems(values);
    setProblems(found);
    if (found.length > 0) {
      form.querySelector<HTMLElement>(`[name="${found[0].field}"]`)!.focus();
      return;
    }
    setBrief(writeBrief(values));
    track('form_submit', values.style);
  }

  return (
    <form id="brief" noValidate hidden={brief !== null} onSubmit={submit}>
      <label>
        Name
        <input name="name" autoComplete="name" required aria-invalid={isInvalid('name')} />
      </label>
      <label>
        Business
        <input name="business" autoComplete="organization" />
      </label>
      <label>
        WhatsApp number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          aria-invalid={isInvalid('phone')}
        />
      </label>
      <label>
        Video goal
        <select
          name="goal"
          value={goal}
          onChange={(event) => setGoal(event.target.value as VideoGoal)}
        >
          {VIDEO_GOALS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="w">
        Style
        <select name="style" value={style} onChange={(event) => setStyle(event.target.value)}>
          <option>{UNDECIDED_STYLE}</option>
          {STYLE_OPTIONS.map(({ label, styles }) => (
            <optgroup key={label} label={label}>
              {styles.map(({ name }) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="w">
        Topic or script
        <textarea name="topic" rows={4} required aria-invalid={isInvalid('topic')} />
      </label>
      <label>
        Reference link (optional)
        <input name="ref" type="url" inputMode="url" aria-invalid={isInvalid('ref')} />
      </label>
      <label>
        Logo and brand colours
        <input name="brand" />
      </label>
      <p className="err w" id="err" role="alert">
        {problems.length > 0 && `Please add ${problems.map(({ needs }) => needs).join(', ')}.`}
      </p>
      <Button look="yellow" className="w" type="submit">
        Create my WhatsApp brief
      </Button>
    </form>
  );
}
