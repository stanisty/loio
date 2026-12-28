'use client';

import type { ComponentProps } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon } from 'lucide-react';
import { CheckIcon as InternalCheckIcon } from '@/icons';

import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof CheckboxPrimitive.Root> & {
  size?: '20' | '16' | '16-dark';
  isV2?: boolean;
};

export const Checkbox = (props: Props) => {
  const { className, size = '20', isV2, ...rest } = props;

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer cursor-pointer border-border-default hover:border-content-primary data-[state=checked]:bg-surface-inverse data-[state=checked]:text-content-inverse data-[state=checked]:border-surface-inverse data-[state=checked]:border-0!',
        'focus-visible:border-dark-600 focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'shrink-0 border shadow-xs transition-[box-shadow,border-color,background-color] duration-(--duration-normal) ease-standard outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-orange-600',
        {
          'border-border-strong bg-surface-default data-[state=checked]:bg-content-link ring-1 ring-transparent transition-[box-shadow,border-color,background-color,opacity] hover:border-sky-200 hover:ring-sky-200 data-[state=checked]:border-transparent data-[state=checked]:hover:opacity-80 data-[state=checked]:hover:ring-transparent':
            isV2,
        },
        { 'size-5 rounded-sm': size === '20' },
        { 'rounded-xs-2 size-4': size === '16' },
        className
      )}
      {...rest}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        {isV2 ? (
          <InternalCheckIcon className={cn('size-3 text-content-inverse', { 'size-2.5': size === '16' })} />
        ) : (
          <CheckIcon className="size-3.5 text-content-inverse" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};
