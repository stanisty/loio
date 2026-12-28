import { DialogClose } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownCloseProps } from '@/components';

export const ResponsiveDropdownClose = (props: ResponsiveDropdownCloseProps) => {
  const { children, className, asChild } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <DialogClose asChild={asChild} className={className}>
        {children}
      </DialogClose>
    );
  }

  // On desktop, just render children as-is (no close behavior needed)
  return <>{children}</>;
};
