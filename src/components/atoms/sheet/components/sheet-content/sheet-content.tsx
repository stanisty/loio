import { SheetOverlay, SheetPortal } from '@/components';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { type ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button } from '@/components/atoms/button';
import { BaseCloseIcon } from '@/icons';

const sheetContentVariants = cva(
  'font-main rounded-t-lg bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-(--duration-slow) data-[state=open]:duration-(--duration-slower)',
  {
    variants: {
      side: {
        right:
          'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 w-3/4 border-l border-border max-w-sm max-sm:max-w-auto rounded-tr-none rounded-bl-lg',
        left: 'data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r border-border max-w-sm max-sm:max-w-auto',
        top: 'data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b border-border',
        bottom:
          'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t border-border',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  }
);

type Props = ComponentProps<typeof SheetPrimitive.Content> &
  VariantProps<typeof sheetContentVariants> & {
    hasClose?: boolean;
    onClose?: () => void;
    overlayClassName?: string;
    onOverlayClick?: ComponentProps<typeof SheetOverlay>['onClick'];
    onOverlayPointerDownCapture?: ComponentProps<typeof SheetOverlay>['onPointerDownCapture'];
    scrollLock?: 'default' | 'nutrient';
    close?: {
      variant?: ComponentProps<typeof Button>['variant'];
      size?: ComponentProps<typeof Button>['size'];
      className?: string;
    };
  };

export const SheetContent = (props: Props) => {
  const {
    className,
    children,
    side = 'right',
    hasClose = true,
    scrollLock = 'default',
    overlayClassName,
    onOverlayClick,
    onOverlayPointerDownCapture,
    close,
    onInteractOutside,
    ...rest
  } = props;

  const handleInteractOutside: NonNullable<ComponentProps<typeof SheetPrimitive.Content>['onInteractOutside']> = (
    event
  ) => {
    if (event.target instanceof Element && event.target.closest('.cky-consent-container')) {
      event.preventDefault();
    }

    onInteractOutside?.(event);
  };

  return (
    <SheetPortal>
      <SheetOverlay
        className={overlayClassName}
        scrollLock={scrollLock}
        onClick={onOverlayClick}
        onPointerDownCapture={onOverlayPointerDownCapture}
      />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(sheetContentVariants({ side }), className)}
        onInteractOutside={handleInteractOutside}
        {...rest}
      >
        {children}
        {hasClose && (
          <SheetPrimitive.Close
            onClick={(e) => {
              e.stopPropagation();
            }}
            asChild
          >
            <Button
              variant={close?.variant ?? 'secondary'}
              size={close?.size ?? 'icon-sm'}
              className={cn(
                'max-xs:bg-grey-300 max-xs:hover:hover:bg-grey-500 text-dark-200 hover:text-dark-300 max-xs:text-dark-300 max-xs:border-grey-300 absolute top-4 right-4 border-0 bg-transparent shadow-none hover:bg-transparent max-sm:right-3 max-sm:size-7 max-sm:rounded-full',
                close?.className
              )}
            >
              <BaseCloseIcon className="size-4" color="currentColor" />
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
};
