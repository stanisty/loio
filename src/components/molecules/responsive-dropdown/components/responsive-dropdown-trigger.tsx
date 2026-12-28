import { DropdownMenuTrigger, DialogTrigger } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownTriggerProps } from '@/components';

export const ResponsiveDropdownTrigger = (props: ResponsiveDropdownTriggerProps) => {
  const { children, asChild = true, className, ...rest } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <DialogTrigger asChild={asChild} className={className} {...rest}>
        {children}
      </DialogTrigger>
    );
  }

  return (
    <DropdownMenuTrigger asChild={asChild} className={className} {...rest}>
      {children}
    </DropdownMenuTrigger>
  );
};
