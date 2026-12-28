import { DropdownMenuCheckboxItem } from '@/components/atoms';
import { CheckIcon } from 'lucide-react';
import { useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownCheckboxItemProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownCheckboxItem = (props: ResponsiveDropdownCheckboxItemProps) => {
  const { children, checked, onCheckedChange, disabled = false, className, containerClassName } = props;
  const { isResponsive, setIsOpen } = useResponsiveDropdownContext();

  if (isResponsive) {
    const handleClick = () => {
      if (disabled) return;
      onCheckedChange?.(!checked);
      setIsOpen?.(false);
    };

    return (
      <button
        className={cn([
          'flex w-full items-center gap-3 rounded-md py-3 text-left font-main text-base',
          disabled ? 'cursor-not-allowed opacity-50' : 'hover:bg-grey-200 active:bg-grey-300',
          className,
        ])}
        onClick={handleClick}
        disabled={disabled}
        role="checkbox"
        aria-checked={checked === 'indeterminate' ? 'mixed' : checked}
      >
        <span
          className={cn(
            'flex size-4 items-center justify-center rounded-sm border border-grey-600',
            checked && 'bg-blue-600 border-blue-600',
            containerClassName
          )}
        >
          {checked && <CheckIcon className="size-3 text-content-inverse" />}
        </span>
        {children}
      </button>
    );
  }

  return (
    <DropdownMenuCheckboxItem
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={className}
      containerClassName={containerClassName}
    >
      {children}
    </DropdownMenuCheckboxItem>
  );
};
