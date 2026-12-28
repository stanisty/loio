import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { type ComponentProps } from 'react';

const badgeVariants = cva(
  [
    'inline-flex items-center h-4 justify-center border w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-[3px] transition-[color,box-shadow] overflow-hidden',
    'text-1.5xs font-medium',
  ],
  {
    variants: {
      variant: {
        signed: 'bg-signed-bg text-signed-text border-transparent py-0.5',
        'in-progress': 'border-transparent bg-in-progress-bg text-in-progress-text py-0.5',
        waiting: 'bg-waiting-bg text-waiting-text border-transparent py-0.5',
        'waiting-for-you': 'bg-waiting-for-you-bg text-waiting-for-you-text border-transparent py-0.5',
        expired: 'border-transparent bg-expired-bg text-expired-text py-0.5',
        revoked: 'border-transparent bg-revoked-bg text-revoked-text py-0.5',
        declined: 'border-transparent bg-declined-bg text-declined-text  py-0.5',
        filled: 'border-transparent bg-filled-bg text-filled-text py-0.5',
        'self-signed': 'border-self-signed-border bg-background text-self-signed-text py-0.5',
        orange: 'border-transparent bg-supper-orange-100 text-content-inverse rounded-full text-2xs font-medium uppercase',
      },
      rounding: {
        default: 'rounded-xs-2',
        full: 'rounded-full',
      },
      px: {
        default: 'px-1',
        none: 'px-0',
      },
    },
    defaultVariants: {
      variant: 'filled',
      rounding: 'default',
      px: 'default',
    },
  }
);

type Props = ComponentProps<'span'> & {
  asChild?: boolean;
  variant?:
    | 'signed'
    | 'waiting'
    | 'in-progress'
    | 'waiting-for-you'
    | 'expired'
    | 'revoked'
    | 'declined'
    | 'filled'
    | 'self-signed'
    | 'orange';
  rounding?: 'full' | 'default';
  px?: 'default' | 'none';
};

export const Badge = (props: Props) => {
  const { className, variant, asChild = false, rounding, px, ...rest } = props;

  const Comp = asChild ? Slot : 'span';

  return <Comp data-slot="badge" className={badgeVariants({ variant, rounding, px, className })} {...rest} />;
};
