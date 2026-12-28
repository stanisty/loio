'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

export type RadioButtonProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>((props, ref) => {
  const { className, ...rest } = props;

  return (
    <input
      {...rest}
      ref={ref}
      type="radio"
      data-slot="radio-button"
      className={cn(
        'peer border-grey-600 bg-white-1000 size-4 shrink-0 appearance-none rounded-full border-[1.5px] transition-[border-color,border-width,box-shadow] outline-none',
        'checked:border-celtic-blue-100 checked:border-[4px]',
        'hover:not-checked:border-[2px] hover:not-checked:border-sky-200',
        'group-hover:not-checked:border-[2px] group-hover:not-checked:border-sky-200',
        'focus-visible:ring-offset-white-1000 focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-1',
        'disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-orange-600',
        className
      )}
    />
  );
});
