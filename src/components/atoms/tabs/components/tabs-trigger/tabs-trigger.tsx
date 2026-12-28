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
        'rounded-md border border-transparent transition-colors duration-(--duration-normal) ease-standard',
        'text-content-primary/50',
        'data-[state=active]:text-content-primary data-[state=active]:border-border-default data-[state=active]:border data-[state=active]:bg-surface-default',
        'hover:bg-surface-subtle',
        'active:bg-action-secondary',
        'outline-none focus-visible:outline-none focus-visible:border-dark-600 focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...rest}
    />
  );
};
