'use client';

import * as SeparatorPrimitive from '@radix-ui/react-separator';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
import { cva } from 'class-variance-authority';

type SeparatorProps = ComponentProps<typeof SeparatorPrimitive.Root> & {
  variant: 'default' | 'dark' | 'black';
};

const separatorVariants = cva(
  [
    'shrink-0',
    'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
    'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
  ],
  {
    variants: {
      variant: {
        dark: 'bg-dark-500',
        black: 'bg-dark-600',
        default: 'bg-border',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export const Separator = (props: SeparatorProps) => {
  const { className, orientation = 'horizontal', decorative = true, variant, ...rest } = props;

  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(separatorVariants({ variant }), className)}
      {...rest}
    />
  );
};
