import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const InputOTPGroup = (props: ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return <div data-slot="input-otp-group" className={cn('flex items-center', className)} {...rest} />;
};
