'use client';

import type { ComponentProps } from 'react';
import { Button } from '@/components/ui/button';
import { useEnquiry, type Choice } from './enquiry-provider';

type Props = {
  choice: Choice;
  /** Shown as a full button in this look. Without it, it is an underlined text button. */
  look?: ComponentProps<typeof Button>['look'];
} & Omit<ComponentProps<'button'>, 'onClick'>;

/** Takes the visitor to the enquiry form with their choice filled in. */
export function ChooseButton({ choice, look, className, ...props }: Props) {
  const { choose } = useEnquiry();
  if (look) {
    return <Button look={look} className={className} onClick={() => choose(choice)} {...props} />;
  }
  return <button className={className ?? 'mk'} onClick={() => choose(choice)} {...props} />;
}
