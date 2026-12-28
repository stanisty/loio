import type { ComponentProps } from 'react';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { cn } from '@/lib/utils';

export const NavigationMenuViewport = (props: ComponentProps<typeof NavigationMenuPrimitive.Viewport>) => {
  const { className, ...rest } = props;

  return (
    <div className={cn('absolute top-full left-0 isolate z-50 flex justify-center')}>
      <NavigationMenuPrimitive.Viewport
        forceMount
        data-slot="navigation-menu-viewport"
        className={cn(
          'origin-top-center bg-surface-overlay text-dark-800 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border shadow md:w-[var(--radix-navigation-menu-viewport-width)]',
          className
        )}
        {...rest}
      />
    </div>
  );
};

type Props = ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean;
};

export const NavigationMenu = (props: Props) => {
  const { className, children, viewport = true, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn('group/navigation-menu relative flex max-w-max flex-1 items-center justify-center', className)}
      {...rest}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
};
