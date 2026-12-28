import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'button'> & {
  direction: 'back' | 'forward';
};

const iconClassName = 'size-4 text-dark-800';

export const EditorButton = ({ direction, className, ...rest }: Props) => {
  return (
    <button
      className={cn(
        'border-grey-600 bg-white-1000 hover:border-grey-700 hover:bg-grey-200 active:border-grey-800 active:bg-grey-400 cursor-pointer rounded-4xl border p-2 transition-colors',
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
