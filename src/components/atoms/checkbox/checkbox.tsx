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
        'peer border-grey-600 hover:border-dark-800 data-[state=checked]:bg-dark-800 data-[state=checked]:text-dark data-[state=checked]:border-dark-800 data-[state=checked]:border-0!',
        'focus-visible:border-dark-600',
        'shrink-0 border shadow-xs transition-[shadow,border] outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-orange-600',
        {
          'border-grey-800 bg-white-1000 data-[state=checked]:bg-celtic-blue-100 ring-1 ring-transparent transition-all hover:border-sky-200 hover:ring-sky-200 data-[state=checked]:border-transparent data-[state=checked]:hover:opacity-80 data-[state=checked]:hover:ring-transparent':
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
          <InternalCheckIcon className={cn('size-3 text-white', { 'size-2.5': size === '16' })} />
        ) : (
          <CheckIcon className="size-3.5 text-white" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};
