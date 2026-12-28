'use client';

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '../../';
import { BaseCloseIcon, BaseMoreIcon } from '@/icons';
import { type ComponentProps, type FC, memo, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { ComposedDropdownContext } from './context';
import { cn } from '@/lib/utils';
import type { ComposedDropdownContents } from './types';

type Props = ComposedDropdownContents & {
  onOpenChange?: (open: boolean) => void;
  triggerClassName?: string;
  triggerButtonClassName?: string;
  TriggerIcon?: FC<ComponentProps<'svg'>>;
  triggerSize?: ComponentProps<typeof Button>['size'];
  renderTrigger?: (isOpened: boolean) => ReactNode;
  sheetTitle?: string;
  triggerVariant?: ComponentProps<typeof Button>['variant'];
  hasSheetHeader?: boolean;
  hasSheetClose?: boolean;
  hasSheetHeaderClose?: boolean;
  sheetHeaderClassName?: string;

  componentProps?: {
    desktop?: {
      root?: ComponentProps<typeof DropdownMenu>;
      content?: ComponentProps<typeof DropdownMenuContent>;
    };
  };
};

export const ComposedDropdown = memo((props: Props) => {
  const {
    onOpenChange,
    triggerClassName,
    triggerButtonClassName,
    TriggerIcon = BaseMoreIcon,
    triggerSize = 'icon-sm',
    renderTrigger,
    sheetTitle = 'Actions',
    triggerVariant = 'outline',
    hasSheetHeader = true,
    hasSheetClose = true,
    hasSheetHeaderClose = false,
    sheetHeaderClassName,
    desktop,
    mobile,
    componentProps,
  } = props;

  const [sheetOpen, setSheetOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSheetChange = (val: boolean) => {
    setSheetOpen(val);
    onOpenChange?.(val);
  };

  const context = useMemo(() => ({ sheetOpen, setSheetOpen, setDropdownOpen }), [sheetOpen, setDropdownOpen]);

  const trigger = useCallback(
    (open: boolean) => (renderTrigger ? renderTrigger(open) : <TriggerIcon className="size-4" />),
    [TriggerIcon, renderTrigger]
  );

  useEffect(() => {
    onOpenChange?.(sheetOpen || dropdownOpen);
  }, [sheetOpen, dropdownOpen, onOpenChange]);

  return (
    <>
      <ComposedDropdownContext.Provider value={context}>
        {mobile && (
          <>
            <Button
              size={triggerSize}
              variant={triggerVariant}
              className={cn('hidden max-md:flex', triggerButtonClassName)}
              onClick={(e) => {
                e.stopPropagation();
                handleSheetChange(true);
              }}
            >
              {trigger(sheetOpen ?? false)}
            </Button>
            <Sheet open={sheetOpen} onOpenChange={handleSheetChange}>
              <SheetContent side="bottom" className={cn('m-4 hidden rounded-lg max-md:flex')} hasClose={hasSheetClose}>
                {hasSheetHeader && (
                  <SheetHeader className={cn('px-4 pt-4 pb-2', sheetHeaderClassName)}>
                    <SheetTitle>{sheetTitle}</SheetTitle>
                    {hasSheetHeaderClose && (
                      <SheetClose
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        asChild
                      >
                        <Button variant="secondary" size="icon-sm">
                          <BaseCloseIcon className="size-4" color="currentColor" />
                        </Button>
                      </SheetClose>
                    )}
                  </SheetHeader>
                )}
                {mobile}
              </SheetContent>
            </Sheet>
          </>
        )}
        {desktop && (
          <DropdownMenu {...componentProps?.desktop?.root} open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <DropdownMenuTrigger asChild className={cn('max-md:hidden', triggerClassName)}>
              <Button size={triggerSize} variant={triggerVariant} className={triggerButtonClassName}>
                {trigger(dropdownOpen ?? false)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              {...componentProps?.desktop?.content}
              className={cn(componentProps?.desktop?.content?.className, 'max-md:hidden')}
              collisionPadding={30}
            >
              {desktop}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </ComposedDropdownContext.Provider>
    </>
  );
});
