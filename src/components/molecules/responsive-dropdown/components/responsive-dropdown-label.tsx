import { DropdownMenuLabel } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownLabelProps } from '@/components';

export const ResponsiveDropdownLabel = (props: ResponsiveDropdownLabelProps) => {
  const { children, inset, className } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    // On mobile, labels are just regular labels (dialog header is separate)
    return <div className={className}>{children}</div>;
  }

  return (
    <DropdownMenuLabel inset={inset} className={className}>
      {children}
    </DropdownMenuLabel>
  );
};
