import { DropdownMenuSeparator } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownSeparatorProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownSeparator = (props: ResponsiveDropdownSeparatorProps) => {
  const { className } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return <div className={cn('bg-grey-400 -mx-2 my-2 h-px', className)} role="separator" />;
  }

  return <DropdownMenuSeparator className={className} />;
};
