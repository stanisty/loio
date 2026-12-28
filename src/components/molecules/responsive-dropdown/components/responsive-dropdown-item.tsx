import { DropdownMenuItem } from '@/components/atoms';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownItemProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownItem = (props: ResponsiveDropdownItemProps) => {
  const { children, onClick, onSelect, disabled = false, variant = 'default', inset, className, ...rest } = props;
  const { isResponsive, setIsOpen } = useResponsiveDropdownContext();

  if (isResponsive) {
    const handleClick = (e: Event) => {
      if (disabled) {
        return;
      }

      onClick?.(e);
      onSelect?.(e);

      if (!e.defaultPrevented) {
        setIsOpen?.(false);
      }
    };

    return (
      <button
        className={cn([
          'font-main flex w-full items-center gap-3 rounded-md px-2 py-3 text-left text-sm font-medium outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset',
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-grey-200 active:bg-grey-300',
          variant === 'destructive' && 'text-red-600',
          className,
        ])}
        onClick={(e) => handleClick(e.nativeEvent)}
        disabled={disabled}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <DropdownMenuItem
      onSelect={(e) => {
        onSelect?.(e);
        onClick?.(e);
      }}
      disabled={disabled}
      variant={variant}
      inset={inset}
      className={className}
      {...rest}
    >
      {children}
    </DropdownMenuItem>
  );
};
