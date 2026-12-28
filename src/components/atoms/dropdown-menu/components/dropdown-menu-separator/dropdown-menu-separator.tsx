import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { type ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { tv } from 'tailwind-variants';
import { useDropdownMenu } from '@/components/atoms/dropdown-menu';

const dropdownMenuSeparatorVariants = tv({
  base: ['-mx-[7.5px] my-[7.5px] h-px'],
  variants: {
    menuVariant: {
      default: ['bg-grey-600'],
      dark: ['bg-dark-600'],
      black: ['bg-dark-700'],
    },
  },
});

export const DropdownMenuSeparator = (props: ComponentProps<typeof DropdownMenuPrimitive.Separator>) => {
  const { className, ...rest } = props;

  const { menuVariant } = useDropdownMenu();

  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(dropdownMenuSeparatorVariants({ menuVariant }), className)}
      {...rest}
    />
  );
};
