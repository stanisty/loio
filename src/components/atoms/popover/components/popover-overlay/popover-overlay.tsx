import { cn } from '@/lib/utils';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import type { ComponentProps } from 'react';

type Props = ComponentProps<typeof PopoverPrimitive.Portal> & {
  onClose: () => void;
  className?: string;
};

export const PopoverOverlay = (props: Props) => {
  const { onClose, className, ...rest } = props;

  return (
    <PopoverPrimitive.Portal {...rest}>
      <div className={cn('fixed inset-0 z-50 bg-black/40', className)} onClick={onClose} />
    </PopoverPrimitive.Portal>
  );
};
