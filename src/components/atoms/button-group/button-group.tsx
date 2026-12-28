import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
import { Separator } from '@/components/atoms/separator';

const buttonGroupVariants = cva(
  "flex w-fit items-stretch [&>*]:focus-visible:z-10 [&>*]:focus-visible:relative [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        horizontal:
          '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
        vertical:
          'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

type ButtonGroupProps = ComponentProps<'div'> &
  VariantProps<typeof buttonGroupVariants> & {
    //
  };

type ButtonGroupTextProps = ComponentProps<'div'> & {
  asChild?: boolean;
};

type ButtonGroupSeparatorProps = ComponentProps<typeof Separator> & {
  //
};

export const ButtonGroup = (props: ButtonGroupProps) => {
  const { className, orientation, ...rest } = props;

  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...rest}
    />
  );
};

export const ButtonGroupText = (props: ButtonGroupTextProps) => {
  const { className, asChild = false, ...rest } = props;

  const Comp = asChild ? Slot : 'div';

  return (
    <Comp
      className={cn(
        "bg-surface-muted flex items-center gap-2 rounded-md border px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...rest}
    />
  );
};

export const ButtonGroupSeparator = (props: ButtonGroupSeparatorProps) => {
  const { className, orientation = 'vertical', ...rest } = props;

  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn('relative !m-0 self-stretch data-[orientation=vertical]:h-auto', className)}
      {...rest}
    />
  );
};
