import { type ComponentProps } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils.ts';
import { tv } from 'tailwind-variants';
import { useDropdownMenu } from '@/components/atoms/dropdown-menu';

const dropdownMenuContentVariants = tv({
  base: [
    'font-main z-50 overflow-x-hidden overflow-y-auto rounded-md p-2 shadow-md',
    'min-w-[8rem] max-h-(--radix-dropdown-menu-content-available-height) origin-(--radix-dropdown-menu-content-transform-origin)',
    'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
    'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
    'data-[side=bottom]:slide-in-from-top-2',
    'data-[side=left]:slide-in-from-right-2',
    'data-[side=right]:slide-in-from-left-2',
    'data-[side=top]:slide-in-from-bottom-2',
  ],
  variants: {
    menuVariant: {
      default: ['bg-background border border-grey-600'],
      dark: ['bg-dark-700 border border-dark-600'],
      black: ['bg-dark-800 border border-dark-700'],
    },
  },
});

export const DropdownMenuContent = (
  props: ComponentProps<typeof DropdownMenuPrimitive.Content> & {
    portalProps?: ComponentProps<typeof DropdownMenuPrimitive.Portal>;
  },
) => {
  const { sideOffset = 4, className, portalProps, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.Portal {...portalProps}>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(dropdownMenuContentVariants({ menuVariant }), className)}
        onPointerDown={(e) => e.stopPropagation()}
        {...rest}
      />
    </DropdownMenuPrimitive.Portal>
  );
};
