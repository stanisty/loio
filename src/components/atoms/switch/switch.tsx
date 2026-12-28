import { cn } from '@/lib/utils';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import type { ComponentProps } from 'react';

export const Switch = (props: ComponentProps<typeof SwitchPrimitive.Root>) => {
  const { className, ...rest } = props;

  return (
    <SwitchPrimitive.Root
      role="switch"
      className={cn(
        'bg-grey-600 relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-(--duration-normal) ease-standard',
        'hover:bg-grey-700',
        'data-[state=checked]:bg-celtic-blue-100 data-[state=checked]:hover:bg-celtic-blue-200',
        'outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...rest}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block h-4 w-4 translate-x-0.5 rounded-full bg-surface-default p-0.5 shadow-sm transition-transform duration-(--duration-normal) ease-standard',
          'data-[state=checked]:translate-x-4.5'
        )}
      />
    </SwitchPrimitive.Root>
  );
};
