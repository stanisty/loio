'use client';

import { cn } from '@/lib/utils';
import { useFormField } from '../../context';
import type { ComponentProps } from 'react';

export const FormMessage = (props: ComponentProps<'p'>) => {
  const { className, ...rest } = props;

  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? '') : props.children;

  if (!body) {
    return null;
  }

  return (
    <p data-slot="form-message" id={formMessageId} className={cn('text-xs text-orange-600', className)} {...rest}>
      {body}
    </p>
  );
};
