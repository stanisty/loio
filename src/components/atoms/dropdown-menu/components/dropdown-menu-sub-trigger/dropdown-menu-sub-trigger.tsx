import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { type ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { ChevronMIcon } from '@/icons';
import { tv } from 'tailwind-variants';
import { useDropdownMenu } from '@/components';

interface DropdownMenuSubTriggerProps extends ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> {
  inset?: boolean;
}

const dropdownMenuSubTriggerVariants = tv({
  base: [
    'flex cursor-pointer items-center rounded-sm px-2 py-1.5 outline-hidden select-none data-[inset]:pl-8 hover:bg-grey-300 focus-visible:ring-[3px] focus-visible:ring-focus-ring',
    'font-medium text-sm',
  ],
  variants: {
    menuVariant: {
      default: [
        'border-border',
        'data-[state=open]:bg-grey-300',
        'text-dark-800 [&>svg]:text-dark-300 hover:[&>svg]:text-dark-800',
      ],
      dark: [
        'border-border',
        'data-[state=open]:bg-dark-600',
        'text-content-inverse [&>svg]:text-content-inverse hover:[&>svg]:text-content-inverse',
      ],
      black: [
        'border-border',
        'data-[state=open]:bg-dark-700',
        'text-content-inverse [&>svg]:text-content-inverse hover:[&>svg]:text-content-inverse',
      ],
    },
  },
});

export const DropdownMenuSubTrigger = (props: DropdownMenuSubTriggerProps) => {
  const { className, inset, children, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(dropdownMenuSubTriggerVariants({ menuVariant }), className)}
      {...rest}
    >
      {children}
      <ChevronMIcon color="currentColor" className="ml-auto size-4 -rotate-90" />
    </DropdownMenuPrimitive.SubTrigger>
  );
};
