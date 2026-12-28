const LINES = [
  ['Name', 'name'],
  ['Business', 'business'],
  ['WhatsApp', 'phone'],
  ['Goal', 'goal'],
  ['Style', 'style'],
  ['Topic or script', 'topic'],
  ['Reference', 'ref'],
  ['Logo and colours', 'brand'],
] as const;

export type BriefField = (typeof LINES)[number][1];
export type BriefValues = Record<BriefField, string>;

export function readBrief(form: HTMLFormElement) {
  const data = new FormData(form);
  return Object.fromEntries(
    LINES.map(([, field]) => [field, String(data.get(field)).trim()]),
  ) as BriefValues;
}

/** What is still missing, in the order the form asks for it. */
export function findProblems({ name, phone, topic, ref }: BriefValues) {
  const problems: { field: BriefField; needs: string }[] = [];
  if (!name) problems.push({ field: 'name', needs: 'your name' });
  if (phone.replace(/\D/g, '').length < 8) {
    problems.push({ field: 'phone', needs: 'a WhatsApp number with at least 8 digits' });
  }
  if (!topic) problems.push({ field: 'topic', needs: 'a topic or script' });
  if (ref && !/^https?:\/\/\S+\.\S+/.test(ref)) {
    problems.push({ field: 'ref', needs: 'a full reference link starting with https://' });
  }
  return problems;
}

export function writeBrief(values: BriefValues) {
  const lines = LINES.filter(([, field]) => values[field]).map(
    ([label, field]) => `${label}: ${values[field]}`,
  );
  return ['Hi Motive9, I want to start a video with Studio Master.', '', ...lines].join('\n');
}
