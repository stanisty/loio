import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const NavigationMenuItem = (props: ComponentProps<typeof NavigationMenuPrimitive.Item>) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn('relative', className)} {...rest} />
  );
};
