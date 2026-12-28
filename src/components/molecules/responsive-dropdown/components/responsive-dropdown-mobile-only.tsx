import type { ReactNode } from 'react';
import { useResponsiveDropdownContext } from '@/components';

interface ResponsiveDropdownMobileOnlyProps {
  children: ReactNode;
}

export const ResponsiveDropdownMobileOnly = (props: ResponsiveDropdownMobileOnlyProps) => {
  const { children } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (!isResponsive) {
    return null;
  }

  return <>{children}</>;
};
