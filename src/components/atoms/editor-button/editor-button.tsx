import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'button'> & {
  direction: 'back' | 'forward';
};

const iconClassName = 'size-4 text-dark-800';

export const EditorButton = ({ direction, className, type = 'button', disabled, ...rest }: Props) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'border-grey-600 bg-surface-default hover:border-grey-700 hover:bg-grey-200 active:border-grey-800 active:bg-grey-400 cursor-pointer rounded-4xl border p-2 transition-colors duration-(--duration-normal) ease-standard',
        'outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...rest}
    >
      {direction === 'back' ? (
        <ChevronMIcon className={cn('rotate-90', iconClassName)} />
      ) : (
        <ChevronMIcon className={cn('-rotate-90', iconClassName)} />
      )}
    </button>
  );
};
