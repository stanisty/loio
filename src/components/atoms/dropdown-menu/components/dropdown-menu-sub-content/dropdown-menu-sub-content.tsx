import { type ComponentProps } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils.ts';
import { tv } from 'tailwind-variants';
import { useDropdownMenu } from '@/components';

const dropdownMenuSubContentVariants = tv({
  base: [
    'z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md p-1 shadow-lg',
    'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
    'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
    'data-[side=top]:slide-in-from-bottom-2',
    'data-[side=right]:slide-in-from-left-2',
    'data-[side=bottom]:slide-in-from-top-2',
    'data-[side=left]:slide-in-from-right-2',
  ],
  variants: {
    menuVariant: {
      default: ['border-grey-600 border-1 bg-background'],
      dark: ['bg-dark-700 border-1 border-dark-600'],
      black: ['bg-dark-800 border-1 border-dark-700'],
    },
  },
});

export const DropdownMenuSubContent = (props: ComponentProps<typeof DropdownMenuPrimitive.SubContent>) => {
  const { className, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(dropdownMenuSubContentVariants({ menuVariant }), className)}
      {...rest}
    />
  );
};
