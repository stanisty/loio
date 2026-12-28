import { DropdownMenuContent, DialogContent } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownContentProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownContent = (props: ResponsiveDropdownContentProps) => {
  const { children, className, showCloseButton, side, align, sideOffset, alignOffset, collisionPadding, ...rest } =
    props;

  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <DialogContent
        className={cn(
          'top-[unset] bottom-10 max-h-[calc(100dvh-3.5rem)] max-w-[674px] translate-y-0 gap-0 p-2',
          className
        )}
        showCloseButton={showCloseButton}
        {...rest}
      >
        {children}
      </DialogContent>
    );
  }

  return (
    <DropdownMenuContent
      className={className}
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      collisionPadding={collisionPadding}
      {...rest}
    >
      {children}
    </DropdownMenuContent>
  );
};
