import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const NavigationMenuLink = (props: ComponentProps<typeof NavigationMenuPrimitive.Link>) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        'text-dark-800 flex flex-col gap-1 rounded-md p-2 text-sm transition-colors outline-none',
        'hover:bg-grey-300 focus:bg-grey-300',
        'active:bg-grey-600 active:text-dark-800',
        className
      )}
      {...rest}
    />
  );
};
