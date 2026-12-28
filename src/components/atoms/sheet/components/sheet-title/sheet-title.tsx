import { type ComponentProps } from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';

export const SheetTitle = (props: ComponentProps<typeof SheetPrimitive.Title>) => {
  const { className, ...rest } = props;

  return (
    <SheetPrimitive.Title data-slot="sheet-title" className={cn('text-dark-700 font-semibold', className)} {...rest} />
  );
};
