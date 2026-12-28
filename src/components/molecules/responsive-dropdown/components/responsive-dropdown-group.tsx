import { DropdownMenuGroup } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownGroupProps } from '@/components';

export const ResponsiveDropdownGroup = (props: ResponsiveDropdownGroupProps) => {
  const { children, className } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return <div className={className}>{children}</div>;
  }

  return <DropdownMenuGroup className={className}>{children}</DropdownMenuGroup>;
};
