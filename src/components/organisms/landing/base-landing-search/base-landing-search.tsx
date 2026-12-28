'use client';

import type { BaseLandingHeaderSearch } from './types';
import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverOverlay,
  PopoverTrigger,
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/atoms';
import { BaseCloseIcon, SearchIcon } from '@/icons';
import { cn } from '@/lib/utils';
import { type ChangeEventHandler, type KeyboardEventHandler, useCallback, useEffect, useState } from 'react';
import { Trigger } from './components';

type Props = BaseLandingHeaderSearch;

export const BaseLandingSearch = (props: Props) => {
  const {
    content,
    value,
    setValue,
    onSubmit,
    popoverInputProps,
    popoverContainerStyles,
    popoverContentProps,
    contentInputProps,
    sheetTrigger = 'button',
    sheetContainerStyles,
    onClear,
  } = props;
  const { placeholder, size = 'sm', ...popoverInputRest } = popoverInputProps ?? {};
  const { sideOffset = -44, className: popoverContentClassName, ...popoverContentRest } = popoverContentProps ?? {};
  const { className: contentInputClassName, ...contentInputRest } = contentInputProps ?? {};

  const [isPopoverOpened, setIsPopoverOpened] = useState(false);
  const [isSheetOpened, setIsSheetOpened] = useState(false);

  const onClose = useCallback(() => {
    setIsPopoverOpened(false);
    setIsSheetOpened(false);
    setValue('');
  }, [setIsPopoverOpened, setValue]);

  const handleClear = useCallback(() => {
    onClose();
    onClear?.();
  }, [onClose, onClear]);

  const onOpenPopover = useCallback(() => setIsPopoverOpened(true), [setIsPopoverOpened]);

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    ({ target }) => {
      setValue(target.value);
    },
    [setValue]
  );

  useEffect(() => {
    document.body.style.overflow = isPopoverOpened || isSheetOpened ? 'hidden' : 'unset';
  }, [isPopoverOpened, isSheetOpened]);

  const onKeyDown: KeyboardEventHandler<HTMLInputElement> = useCallback(
    ({ key }) => {
      if (key === 'Enter') {
        onSubmit(value);
        onClose();
      }
    },
    [onSubmit, value, onClose]
  );

  return (
    <>
      <Sheet open={isSheetOpened} onOpenChange={setIsSheetOpened}>
        {sheetTrigger === 'button' ? (
          <SheetTrigger asChild>
            <Button size="icon-sm" variant="outline" className="max-md:flex hidden" aria-label="Search">
              <SearchIcon />
            </Button>
          </SheetTrigger>
        ) : (
          <div className={cn("relative w-full max-md:flex hidden", sheetContainerStyles)}>
            <Trigger
              Wrapper={SheetTrigger}
              size={size}
              placeholder={placeholder}
              value={value}
              inputRest={popoverInputRest}
            />
          </div>
        )}

        <SheetContent hasClose={false} side="top" className="rounded-none border-t-0 h-dvh">
          <div className="border-b border-grey-800 pb-px">
            <Input
              leftIcon={<SearchIcon color="var(--color-dark-400)" />}
              autoFocus
              onChange={handleChange}
              value={value}
              className="border-none ring-transparent focus-visible:ring-transparent px-10 font-regular"
              rightIcon={
                <Button variant="ghost" size="icon-sm" onClick={handleClear}>
                  <BaseCloseIcon className="size-4" />
                </Button>
              }
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="mt-3 h-full">{content({ onClose, setValue, value })}</div>
        </SheetContent>
      </Sheet>
      <Popover open={isPopoverOpened} onOpenChange={setIsPopoverOpened}>
        <div
          className={cn(
            'relative max-w-75 max-sm:max-w-53 min-w-40 w-full mx-8 flex justify-end',
            'max-sm:min-w-0 max-md:mx-4',
            'max-md:hidden',
            popoverContainerStyles
          )}
        >
          <Trigger
            Wrapper={PopoverTrigger}
            size={size}
            onClick={onOpenPopover}
            placeholder={placeholder}
            value={value}
            inputRest={popoverInputRest}
          />
        </div>
        <PopoverOverlay onClose={onClose} />
        <PopoverContent
          className={cn('w-full mt-2 p-0 rounded-lg', popoverContentClassName)}
          sideOffset={sideOffset}
          {...popoverContentRest}
        >
          <div className="border-b border-grey-800 pb-px">
            <Input
              leftIcon={<SearchIcon color="var(--color-dark-400)" />}
              autoFocus
              onChange={handleChange}
              onKeyDown={onKeyDown}
              value={value}
              className={cn(
                'border-none ring-transparent focus-visible:ring-transparent px-10 focus-visible:ring-0 focus-visible:ring-offset-0 font-regular',
                contentInputClassName
              )}
              rightIcon={
                <Button variant="ghost" size="icon-sm" onClick={handleClear}>
                  <BaseCloseIcon className="size-4" />
                </Button>
              }
              {...contentInputRest}
            />
          </div>

          <div className="mt-3">{content({ onClose, value, setValue })}</div>
        </PopoverContent>
      </Popover>
    </>
  );
};
