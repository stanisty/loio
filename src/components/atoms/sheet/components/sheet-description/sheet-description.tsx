import { type ComponentProps } from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';

export const SheetDescription = (props: ComponentProps<typeof SheetPrimitive.Title>) => {
  const { className, ...rest } = props;

  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(
        'text-dark-600 text-sm',
        className
      )}
      {...rest}
    />
  );
};
