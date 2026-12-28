import type { ReactNode } from 'react';
import { useResponsiveDropdownContext } from '@/components';

interface ResponsiveDropdownDesktopOnlyProps {
  children: ReactNode;
}

export const ResponsiveDropdownDesktopOnly = (props: ResponsiveDropdownDesktopOnlyProps) => {
  const { children } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return null;
  }

  return <>{children}</>;
};
