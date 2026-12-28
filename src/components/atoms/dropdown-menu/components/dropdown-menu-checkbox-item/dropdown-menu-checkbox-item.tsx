import { type ComponentProps } from 'react';

import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { CheckIcon } from 'lucide-react';
import { cn } from '../../../../../lib/utils';

type Props = ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  containerClassName?: string;
  checkIconClassName?: string;
};

export const DropdownMenuCheckboxItem = ({
  className,
  children,
  checked,
  containerClassName,
  checkIconClassName,
  ...props
}: Props) => {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "group hover:bg-grey-300 relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2.5 outline-hidden select-none focus-visible:ring-[3px] focus-visible:ring-focus-ring data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        className={cn(
          checked && 'border-dark-800 bg-dark-800 border-0!',
          'group-hover:border-black-800 rounded-xs-2 border-grey-800 pointer-events-none flex size-5 items-center justify-center border transition-colors',
          containerClassName
        )}
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className={cn('size-4 text-content-inverse', checkIconClassName)} />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
};
