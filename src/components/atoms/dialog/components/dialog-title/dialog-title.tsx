import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
import { type ComponentProps } from 'react';

export const DialogTitle = (props: ComponentProps<typeof DialogPrimitive.Title>) => {
  const { className, ...rest } = props;

  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn('text-dark-800 font-semibold', className)}
      {...rest}
    />
  );
};
