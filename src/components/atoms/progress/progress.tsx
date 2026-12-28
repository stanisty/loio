'use client';

import { type ComponentProps } from 'react';
import * as ProgressPrimitive from '@radix-ui/react-progress';

import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof ProgressPrimitive.Root> & {
  progress?: number;
  max?: number;
  wrapperClassName?: string;
  hasNotIndicator?: true;
  inverse?: boolean;
  disabled?: boolean;
  labelClassName?: string;
};

export const Progress = (props: Props) => {
  const {
    className,
    progress = 0,
    max = 0,
    wrapperClassName,
    hasNotIndicator,
    inverse,
    disabled,
    labelClassName,
    ...rest
  } = props;

  const value = disabled ? 0 : (progress * 100) / max;

  return (
    <div className={cn('flex w-full items-center gap-2', wrapperClassName)}>
      <ProgressPrimitive.Root
        data-slot="progress"
        className={cn('bg-grey-600 relative h-1 flex-1 overflow-hidden rounded-full', className)}
        {...rest}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn('bg-dark-700 h-full w-full flex-1 transition-[width,background-color] duration-(--duration-normal) ease-standard', inverse && 'bg-surface-default')}
          style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
        />
      </ProgressPrimitive.Root>
      {!hasNotIndicator && progress !== undefined && max !== undefined && (
        <span
          className={cn('text-dark-400 text-xs', disabled && 'text-dark-350', labelClassName)}
          data-slot="progress-label"
        >
          {progress}/{max}
        </span>
      )}
    </div>
  );
};
