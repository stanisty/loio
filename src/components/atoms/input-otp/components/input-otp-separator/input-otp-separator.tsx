import { BaseSubtractIcon } from '@/icons';
import type { ComponentProps } from 'react';

export const InputOTPSeparator = (props: ComponentProps<'div'>) => {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <BaseSubtractIcon className='text-dark-800' color='currentColor'/>
    </div>
  );
};
