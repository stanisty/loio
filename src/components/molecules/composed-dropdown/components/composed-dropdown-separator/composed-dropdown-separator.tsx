import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const ComposedDropdownSeparator = (props: ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn('bg-grey-600 relative -right-1 -left-1 my-[7.5px] h-px w-[calc(100%+1rem)]', className)}
      {...rest}
    />
  );
};
