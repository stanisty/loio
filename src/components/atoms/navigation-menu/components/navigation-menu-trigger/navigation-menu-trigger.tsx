import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
import { ChevronMIcon } from '@/icons';

export const NavigationMenuTrigger = (props: ComponentProps<typeof NavigationMenuPrimitive.Trigger>) => {
  const { className, children, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(
        'group inline-flex items-center justify-center',
        'h-9 w-max rounded-md px-4 py-2',
        'bg-background text-sm font-medium text-dark-800',
        'outline-none transition-colors duration-(--duration-normal) ease-standard disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'hover:bg-grey-300 hover:text-dark-800',
        'active:bg-grey-600 active:text-dark-800 data-[state=open]:bg-grey-300',
        'cursor-pointer',
        className
      )}
      {...rest}
    >
      {children}
      <ChevronMIcon
        className="relative top-[-1px] ml-1 size-4 transition duration-(--duration-slow) group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
};
