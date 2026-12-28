import { Input, type InputProps } from '@/components/atoms';
import { SearchIcon } from '@/icons';
import type { ElementType } from 'react';

type Props = {
  Wrapper: ElementType;
  size: InputProps['size'];
  placeholder: InputProps['placeholder'];
  onClick?: InputProps['onClick'];
  value: InputProps['value'];
  inputRest: Omit<InputProps, 'size' | 'placeholder'>;
};

export const Trigger = ({ Wrapper, size, placeholder, onClick, value, inputRest }: Props) => {
  return (
    <Wrapper
      asChild
      className={
        'absolute inset-0 outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset rounded-md'
      }
    >
      <div className="absolute inset-0">
        <Input
          leftIcon={<SearchIcon />}
          size={size}
          placeholder={placeholder}
          onClick={onClick}
          value={value}
          readOnly
          wrapperClassName="max-md:flex max-md:justify-end"
          contentClassName="max-md:w-full"
          aria-readonly
          {...inputRest}
        />
        {!value && !placeholder && (
          <span className="text-dark-400 text-sm font-normal absolute top-2.25 left-8 pointer-events-none">Search</span>
        )}
      </div>
    </Wrapper>
  );
};
