import { cn } from '@/lib/utils';
import { OTPInput  } from 'input-otp';
import type { ComponentProps } from 'react';

type Props = ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
};

export const InputOtp = (props: Props) => {
  const { className, containerClassName, ...rest } = props;

  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn('flex items-center gap-2 has-disabled:opacity-50', containerClassName)}
      className={cn('disabled:cursor-not-allowed', className)}
      {...rest}
    />
  );
};
