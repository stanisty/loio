import { DropdownMenuRadioGroup } from '@/components/atoms';
import { RadioGroupContext, useResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownRadioGroupProps } from '@/components';

export const ResponsiveDropdownRadioGroup = (props: ResponsiveDropdownRadioGroupProps) => {
  const { children, value, onValueChange, className } = props;
  const { isResponsive } = useResponsiveDropdownContext();

  if (isResponsive) {
    return (
      <RadioGroupContext.Provider value={{ value, onValueChange }}>
        <div role="radiogroup" className={className}>
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }

  return (
    <DropdownMenuRadioGroup value={value} onValueChange={onValueChange} className={className}>
      {children}
    </DropdownMenuRadioGroup>
  );
};
