import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { type ComponentProps } from 'react';
import { cn } from '@/lib/utils';

import { BaseCloseIcon } from '@/icons';
import { Button, useDropdownMenu } from '@/components';
import { tv } from 'tailwind-variants';

interface DropdownMenuLabelProps extends ComponentProps<typeof DropdownMenuPrimitive.Label> {
  inset?: boolean;
  onClose?: () => void;
  showClose?: boolean;
}

const dropdownMenuLabelVariants = tv({
  base: ['flex items-center justify-between p-2 data-[inset]:pl-8 text-sm font-medium'],
  variants: {
    menuVariant: {
      default: ['text-dark-800'],
      dark: ['text-content-inverse'],
      black: ['text-content-inverse'],
    },
  },
});

export const DropdownMenuLabel = (props: DropdownMenuLabelProps) => {
  const { className, inset, children, onClose, showClose = false, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(dropdownMenuLabelVariants({ menuVariant }), className)}
      {...rest}
    >
      {children}
      {showClose && !!onClose && (
        <Button onClick={onClose} size="icon-sm" variant="ghost">
          <BaseCloseIcon className="size-4 cursor-pointer" />
        </Button>
      )}
    </DropdownMenuPrimitive.Label>
  );
};
