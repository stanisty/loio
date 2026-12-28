import { cn } from '@/lib/utils';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import type { ComponentProps } from 'react';

export const Switch = (props: ComponentProps<typeof SwitchPrimitive.Root>) => {
  const { className, ...rest } = props;

  return (
    <SwitchPrimitive.Root
      role="switch"
      className={cn(
        'bg-grey-600 relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200',
        'data-[state=checked]:bg-celtic-blue-100',
        className
      )}
      {...rest}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block h-4 w-4 translate-x-0.5 rounded-full bg-white p-0.5 shadow-sm transition-transform duration-200',
          'data-[state=checked]:translate-x-4.5'
        )}
      />
    </SwitchPrimitive.Root>
  );
}
