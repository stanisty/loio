'use client';
import { Command as CommandPrimitive } from 'cmdk';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/atoms';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type Props = ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
};

export const Command = (props: ComponentProps<typeof CommandPrimitive>) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive
      data-slot="command"
      className={cn('bg-background text-dark-800 flex h-full w-full flex-col overflow-hidden rounded-md', className)}
      {...rest}
    />
  );
};

export const CommandDialog = (props: Props) => {
  const {
    title = 'Command Palette',
    description = 'Search for a command to run...',
    children,
    className,
    showCloseButton = true,
    ...rest
  } = props;

  return (
    <Dialog {...rest}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn('overflow-hidden p-0', className)}
        showCloseButton={showCloseButton}
        closeClassName="text-dark-200"
      >
        <Command className="[&_[cmdk-group-heading]]:text-dark-400 **:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};
