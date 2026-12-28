import { cn } from '@/lib/utils';
import { OTPInputContext } from 'input-otp';
import { useContext, type ComponentProps } from 'react';

type Props = ComponentProps<'div'> & {
  index: number;
};

export const InputOTPSlot = (props: Props) => {
  const { index, className, ...rest } = props;

  const inputOTPContext = useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};
  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        'data-[active=true]:border-grey-600 border-grey-600 relative flex h-9 w-9 items-center justify-center border-y border-r text-sm transition-[border-color,box-shadow] duration-(--duration-normal) ease-standard outline-none first:rounded-l-md first:border-l last:rounded-r-md',
        'data-[active=true]:ring-[3px] data-[active=true]:ring-focus-ring data-[active=true]:ring-offset-1 data-[active=true]:ring-offset-focus-ring-offset data-[active=true]:z-10',
        'focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
        'data-[active=true]:aria-invalid:border-system-error data-[active=true]:aria-invalid:ring-system-error aria-invalid:border-system-error',
        className
      )}
      {...rest}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-dark-800 h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  );
};
