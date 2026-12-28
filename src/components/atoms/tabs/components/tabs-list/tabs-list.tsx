import * as TabsPrimitive from '@radix-ui/react-tabs';
import { type ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof TabsPrimitive.List>;

export const TabsList = (props: Props) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        'bg-grey-300 inline-flex w-fit items-center justify-center gap-1 rounded-lg',
        'data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col',
        className
      )}
      {...rest}
    />
  );
};
