import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type Props = ComponentProps<'button'>;

export const SheetItem = (props: Props) => {
  const { children, className, onClick = () => {}, type = 'button', ...rest } = props;

  return (
    <button
      type={type}
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
      className={cn(
        'text-sm font-medium cursor-pointer text-dark-800 flex w-full items-center gap-2 px-4 py-3 border-border text-left hover:bg-grey-300 active:bg-grey-400 transition-[background-color] duration-(--duration-slow) ease-standard',
        'outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
