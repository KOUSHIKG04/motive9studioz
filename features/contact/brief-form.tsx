'use client';

import { useState, type SubmitEvent } from 'react';
import { UNDECIDED, useEnquiry, WANTS, type Want } from '@/components/enquiry/enquiry-provider';
import { Button } from '@/components/ui/button';
import { Host } from '@/components/ui/section-heading';
import { track } from '@/lib/analytics';
import { DIVISIONS } from '@/lib/content/styles';
import { findProblems, readBrief, writeBrief, type BriefField } from './brief';

const ALL_STYLES = DIVISIONS.flatMap(({ styles }) => styles);

export function BriefForm() {
  const { division, setDivision, style, setStyle, want, setWant, brief, setBrief } = useEnquiry();
  /** The styles of the chosen division, or all of them while it is open. */
  const styles = DIVISIONS.find(({ name }) => name === division)?.styles ?? ALL_STYLES;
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
    track('form_submit', `${values.want} / ${values.division}`);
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
        Email (optional)
        <input
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          aria-invalid={isInvalid('email')}
        />
      </label>
      <label>
        I want
        <select name="want" value={want} onChange={(event) => setWant(event.target.value as Want)}>
          {WANTS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        Division
        <select
          name="division"
          value={division}
          onChange={(event) => {
            setDivision(event.target.value);
            setStyle('');
          }}
        >
          <option>{UNDECIDED}</option>
          {DIVISIONS.map(({ name }) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="w">
        Style, if you know it
        <input
          name="style"
          list="style-names"
          autoComplete="off"
          value={style}
          onChange={(event) => setStyle(event.target.value)}
        />
        <datalist id="style-names">
          {styles.map(({ name }) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </label>
      <label className="w">
        What are you selling or teaching?
        <textarea name="topic" rows={3} required aria-invalid={isInvalid('topic')} />
      </label>
      <label className="w">
        Link to footage, product or reference (optional)
        <input name="ref" type="url" inputMode="url" aria-invalid={isInvalid('ref')} />
      </label>
      <label>
        Deadline (optional)
        <input name="deadline" />
      </label>
      <label>
        Language
        <select name="language">
          <option>English</option>
          <option>Kannada</option>
        </select>
      </label>
      <p className="err w" id="err" role="alert">
        {problems.length > 0 && `Please add ${problems.map(({ needs }) => needs).join(', ')}.`}
      </p>
      <Button look="yellow" className="w" type="submit">
        Create my WhatsApp message
      </Button>
      <div className="w checked">
        <Host job="check">Checked before it reaches you.</Host>
      </div>
    </form>
  );
}
