'use client';

import { Command as CommandPrimitive } from 'cmdk';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
import { BaseCloseIcon, SearchIcon } from '@/icons';
import { Button } from '@/components/atoms';

type Props = ComponentProps<typeof CommandPrimitive.Input> & {
  onClose?: () => void;
};

export const CommandInput = (props: Props) => {
  const { className, onClose, ...rest } = props;

  return (
    <div data-slot="command-input-wrapper" className="flex h-9 items-center gap-2 border-b px-3">
      <SearchIcon className="size-4 shrink-0 text-dark-400" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'placeholder:text-dark-400 flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...rest}
      />
      {onClose && (
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={onClose}
          className="text-dark-500 flex shrink-0 justify-center items-center"
        >
          <BaseCloseIcon className="size-4 text-dark-200" />
        </Button>
      )}
    </div>
  );
};
