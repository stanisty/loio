import { DropdownMenuRadioItem } from '@/components/atoms';
import { CircleIcon } from 'lucide-react';
import { useResponsiveDropdownContext, useRadioGroupContext } from '@/components';
import type { ResponsiveDropdownRadioItemProps } from '@/components';
import { cn } from '@/lib/utils';

export const ResponsiveDropdownRadioItem = (props: ResponsiveDropdownRadioItemProps) => {
  const { children, value, disabled = false, className } = props;
  const { isResponsive, setIsOpen } = useResponsiveDropdownContext();
  const radioGroupContext = useRadioGroupContext();

  const isSelected = radioGroupContext?.value === value;

  if (isResponsive) {
    const handleClick = () => {
      if (disabled) return;
      radioGroupContext?.onValueChange?.(value);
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
        role="radio"
        aria-checked={isSelected}
      >
        <span className="flex size-4 items-center justify-center">
          {isSelected && <CircleIcon className="size-2 fill-current" />}
        </span>
        {children}
      </button>
    );
  }

  return (
    <DropdownMenuRadioItem value={value} disabled={disabled} className={className}>
      {children}
    </DropdownMenuRadioItem>
  );
};
