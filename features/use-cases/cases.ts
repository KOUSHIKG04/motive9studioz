import type { JobId } from '@/lib/content/jobs';

/** Without a division, the visitor picks one in the form. */
type UseCase = { title: string; text: string; division?: string; job: JobId };

export const USE_CASES: UseCase[] = [
  {
    title: 'Product brand or online store',
    text: 'Product photos in, a CGI hero video or ad out.',
    division: 'CGI Commercial',
    job: 'shot',
  },
  {
    title: 'Gym, café, salon or clinic',
    text: 'Explain what you offer without going on camera.',
    division: 'Faceless',
    job: 'captions',
  },
  {
    title: 'Creator, coach or founder',
    text: 'Your talking clip, styled in one template.',
    division: 'Talking Head',
    job: 'pacing',
  },
  {
    title: 'App or SaaS team',
    text: 'A demo or launch promo with your exact screens.',
    division: 'SaaS Product Explainer',
    job: 'direction',
  },
  {
    title: 'Agency that needs extra editing',
    text: 'More editing capacity when your team is full.',
    job: 'sound',
  },
];
