import { DialogHeader, DialogTitle, DialogClose, DropdownMenuLabel } from '@/components/atoms';
import { BaseCloseIcon } from '@/icons';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownHeaderProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownHeader = (props: ResponsiveDropdownHeaderProps) => {
  const { inset, onClose, className, children } = props;

  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <DialogHeader
        data-inset={inset}
        className={cn('mb-3 flex h-[56px] flex-row items-center gap-3 p-2 data-[inset]:pl-8', className)}
      >
        <DialogTitle className="font-main text-sm font-medium">{children}</DialogTitle>

        {isResponsive && !!onClose && (
          <DialogClose asChild className="ml-auto">
            <BaseCloseIcon className="bg-grey-300 asd size-9 rounded-md p-2.5" />
          </DialogClose>
        )}
      </DialogHeader>
    );
  }

  return (
    <DropdownMenuLabel inset={inset} showClose={false} onClose={onClose} className={cn('text-base', className)}>
      {children}
    </DropdownMenuLabel>
  );
};
