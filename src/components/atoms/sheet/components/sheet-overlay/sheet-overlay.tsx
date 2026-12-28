'use client';

import * as SheetPrimitive from '@radix-ui/react-dialog';
import { type ComponentProps, forwardRef, useEffect } from 'react';

import { cn } from '@/lib/utils.ts';

export type SheetScrollLock = 'default' | 'nutrient';

type Props = ComponentProps<typeof SheetPrimitive.Overlay> & {
  scrollLock?: SheetScrollLock;
};

function lockBodyScroll(): void {
  if (typeof window === 'undefined') return;

  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

  document.body.style.overflow = 'hidden';
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll(): void {
  if (typeof window === 'undefined') return;

  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

export const SheetOverlay = forwardRef<HTMLDivElement, Props>(function SheetOverlay(props, ref) {
  const { className, onClick, scrollLock = 'default', ...rest } = props;
  const isNutrientMode = scrollLock === 'nutrient';

  useEffect(() => {
    if (!isNutrientMode) return;

    lockBodyScroll();
    return unlockBodyScroll;
  }, [isNutrientMode]);

  function handleClick(e: React.MouseEvent<HTMLDivElement>): void {
    e.stopPropagation();
    onClick?.(e);
  }

  const overlayClassName = cn([
    'fixed inset-0 z-50 bg-black-500 backdrop-blur-xs', // overlay base class
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0', // animations
    className,
  ]);

  const sharedProps = {
    ref,
    'data-slot': 'sheet-overlay',
    onClick: handleClick,
    ...rest,
  };

  return (
    <SheetPrimitive.Close asChild>
      {isNutrientMode ? (
        <div {...sharedProps} className={cn('pointer-events-auto', overlayClassName)} />
      ) : (
        <SheetPrimitive.Overlay {...sharedProps} className={overlayClassName} />
      )}
    </SheetPrimitive.Close>
  );
});
