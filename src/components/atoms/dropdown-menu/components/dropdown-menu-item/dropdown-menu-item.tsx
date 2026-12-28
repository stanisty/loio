import { type ComponentProps } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';
import { tv } from 'tailwind-variants';
import { useDropdownMenu } from '@/components/atoms/dropdown-menu';

type Props = ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: 'default' | 'destructive';
};

const dropdownMenuItemVariants = tv({
  base: [
    'text-sm font-medium h-9 flex gap-2 items-center px-2 py-2 outline-0 rounded-sm cursor-pointer',
    'focus-visible:ring-[3px] focus-visible:ring-focus-ring',
    'data-[disabled]:cursor-not-allowed data-[disabled]:hover:bg-transparent',
  ],
  variants: {
    menuVariant: {
      default: [
        'text-dark-800 border-border hover:bg-grey-300 [&>svg]:text-dark-300 hover:[&>svg]:text-dark-800',
        ' data-[disabled]:[&>svg]:text-grey-700 data-[disabled]:hover:[&>svg]:text-grey-700 data-[disabled]:text-grey-700',
      ],
      dark: [
        'text-content-inverse border-border bg-dark-700 hover:bg-dark-600 [&>svg]:text-content-inverse',
        'data-[disabled]:text-dark-0 data-[disabled]:[&>svg]:text-dark-0',
      ],
      black: [
        'text-content-inverse border-border bg-dark-800 hover:bg-dark-700 [&>svg]:text-content-inverse',
        'data-[disabled]:text-dark-0 data-[disabled]:[&>svg]:text-dark-0',
      ],
    },
  },
});

export const DropdownMenuItem = (props: Props) => {
  const { className, inset, variant = 'default', disabled, onClick = () => {}, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        onClick(e);
      }}
      className={cn(dropdownMenuItemVariants({ menuVariant }), disabled && '', className)}
      {...rest}
    />
  );
};
