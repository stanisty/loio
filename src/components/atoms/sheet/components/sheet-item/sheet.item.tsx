import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type Props = ComponentProps<'div'>;

export const SheetItem = (props: Props) => {
  const { children, className, onClick = () => {}, ...rest } = props;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
      className={cn(
        'text-sm font-medium cursor-pointer text-dark-800 flex items-center gap-2 px-4 py-3 border-border text-left hover:bg-grey-300 transition-[background-color] duration-300',
        className
      )}
      role="button"
      {...rest}
    >
      {children}
    </div>
  );
};
