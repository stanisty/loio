import { type ComponentProps } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

export const TabsTrigger = (props: ComponentProps<typeof TabsPrimitive.Trigger>) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'flex flex-1 cursor-pointer items-center justify-center gap-1.5',
        'px-3 py-1 text-sm font-medium whitespace-nowrap',
        'rounded-md border border-transparent transition-colors',
        'text-dark-800/50',
        'data-[state=active]:text-dark-800 data-[state=active]:border-grey-600 data-[state=active]:border data-[state=active]:bg-white',
        'hover:bg-grey-100',
        'focus-visible:border-dark-600 focus-visible:ring-grey-700 focus-visible:ring-[1px]',
        'disabled:pointer-events-none disabled:opacity-50',
        className
      )}
      {...rest}
    />
  );
};
