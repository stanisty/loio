import { forwardRef, type ComponentProps } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils.ts';
import { BaseCloseIcon } from '@/icons';

const dialogContentVariants = cva(
  [
    'border-border bg-background max-w-118.75',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'fixed top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]',
    'max-h-[calc(100dvh-2rem)] w-118.75 overflow-auto max-md:w-[calc(100vw-2rem)]',
    'p-6',
    'rounded-2lg z-[500] grid gap-4 border shadow-lg duration-(--duration-normal)',
  ],
  {
    variants: {
      animation: {
        fade: ['data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'],
        scale: [
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-(--duration-slow)',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        ],
      },
    },
    defaultVariants: {
      animation: 'fade',
    },
  }
);

type Props = ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof dialogContentVariants> & {
    showCloseButton?: boolean;
    overlayProps?: ComponentProps<typeof DialogOverlay>;
    withoutOverlay?: boolean;
    closeClassName?: string;
    closeLabel?: string;
    isClosing?: boolean;
  };

export const DialogPortal = (props: ComponentProps<typeof DialogPrimitive.Portal>) => {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
};

export const DialogOverlay = forwardRef<HTMLDivElement, ComponentProps<typeof DialogPrimitive.Overlay>>(
  (props, ref) => {
    const { className, ...rest } = props;

    return (
      <DialogPrimitive.Overlay
        ref={ref}
        data-slot="dialog-overlay"
        className={cn(
          'font-main data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 bg-black-500 fixed inset-0 z-[500] backdrop-blur-xs outline-none',
          className
        )}
        {...rest}
      />
    );
  }
);

export const DialogContent = (props: Props) => {
  const { className, children, showCloseButton, overlayProps, closeClassName, closeLabel = 'Close', animation, withoutOverlay, isClosing, onInteractOutside, ...rest } =
    props;

  const handleInteractOutside: NonNullable<ComponentProps<typeof DialogPrimitive.Content>['onInteractOutside']> = (
    event
  ) => {
    if (event.target instanceof Element && event.target.closest('.cky-consent-container')) {
      event.preventDefault();
    }

    onInteractOutside?.(event);
  };

  return (
    <DialogPortal data-slot="dialog-portal">
      {!withoutOverlay && (
        <DialogOverlay {...overlayProps} {...(isClosing ? { 'data-state': 'closed' as const } : {})} />
      )}
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(dialogContentVariants({ animation }), className)}
        onInteractOutside={handleInteractOutside}
        {...rest}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className={cn(
              "ring-offset-background absolute top-4 right-4 flex size-7 cursor-pointer items-center justify-center rounded-md border border-transparent bg-surface-default p-0 text-dark-400 transition-[background-color,color] duration-(--duration-normal) ease-standard outline-none hover:bg-grey-300 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
              closeClassName
            )}
          >
            <BaseCloseIcon />
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
};
