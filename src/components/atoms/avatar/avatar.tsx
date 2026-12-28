import * as AvatarPrimitive from '@radix-ui/react-avatar';

import { cn } from '@/lib/utils';
import { type ComponentProps } from 'react';
import { tv } from 'tailwind-variants';

const avatarVariants = tv({
  base: [],
  variants: {
    size: {
      1: 'size-1 text-xs',
      2: 'size-2 text-xs',
      3: 'size-3 text-xs',
      4: 'size-4 text-xs',
      5: 'size-5 text-xs',
      6: 'size-6 text-xs',
      7: 'size-8 text-xs',
      8: 'size-10',
      9: 'size-12',
    },
  },
  defaultVariants: {
    size: 5,
  },
});

type Props = ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
};

export const Avatar = (props: Props) => {
  const { className, size, ...rest } = props;

  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn('relative flex shrink-0 overflow-hidden rounded-full', avatarVariants({ size }), className)}
      {...rest}
    />
  );
};
