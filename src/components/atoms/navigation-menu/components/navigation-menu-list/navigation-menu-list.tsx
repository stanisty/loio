import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const NavigationMenuList = (props: ComponentProps<typeof NavigationMenuPrimitive.List>) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn('group flex flex-1 list-none items-center justify-center gap-1', className)}
      {...rest}
    />
  );
};
