'use client';

import { cn } from '@/lib/utils.ts';
import {
  type ComponentProps,
  type FocusEventHandler,
  type ChangeEventHandler,
  type ReactNode,
  forwardRef,
  useCallback,
  useId,
  useState,
  useEffect,
} from 'react';
import { inputVariants, statesClasses } from './styles';

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  label?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  error?: string;
  invalid?: boolean;
  wrapperClassName?: string;
  size?: 'xl' | 'lg' | 'md' | 'sm';
  color?: 'default' | 'grey';
  contentClassName?: string;
  shouldNotHaveXlBehavior?: boolean;
  labelClassName?: string;
  leftIconClassName?: string;
  rightIconClassName?: string;
  applyStatesClasses?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    className,
    type,
    size = 'md',
    error,
    leftIcon,
    rightIcon,
    label,
    disabled,
    placeholder = ' ',
    onFocus: _onFocus,
    onBlur: _onBlur,
    value,
    onChange: _onChange,
    wrapperClassName,
    contentClassName,
    color,
    shouldNotHaveXlBehavior,
    labelClassName,
    leftIconClassName,
    rightIconClassName,
    applyStatesClasses = true,
    invalid,
    ...rest
  } = props;

  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!value);

  const id = useId();

  const isXL = !shouldNotHaveXlBehavior && size === 'xl';

  const onFocus: FocusEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      _onFocus?.(e);
      setIsFocused(true);
    },
    [setIsFocused, _onFocus]
  );

  const onBlur: FocusEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      _onBlur?.(e);
      setIsFocused(false);
    },
    [setIsFocused, _onBlur]
  );

  const onChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      _onChange?.(e);
      setHasValue(!!e.target.value);
    },
    [_onChange]
  );

  useEffect(() => {
    setHasValue(!!value);
  }, [value]);

  return (
    <div className={cn('w-full', wrapperClassName)}>
      {label && (
        <label
          htmlFor={id}
          className={cn(
            isXL
              ? [
                  'text-dark-200 absolute top-2 pl-4 text-xs transition-[color,opacity,transform] duration-(--duration-normal) ease-standard',
                  leftIcon && 'pl-8',
                  !isFocused && !hasValue && 'top-4',
                ]
              : 'text-dark-800 mb-2 block text-sm font-medium',
            disabled && 'text-dark-200',
            labelClassName
          )}
        >
          {label}
        </label>
      )}

      <div className={cn('relative w-full', contentClassName)}>
        {leftIcon && (
          <div
            className={cn(
              'text-dark-500 pointer-events-none absolute top-1/2 left-3 z-10 flex -translate-y-1/2 items-center justify-center',
              disabled && 'text-dark-200',
              leftIconClassName
            )}
          >
            {leftIcon}
          </div>
        )}

        <input
          {...rest}
          id={id}
          aria-invalid={invalid || !!error}
          type={type}
          disabled={disabled}
          aria-disabled={disabled}
          data-slot="input"
          placeholder={placeholder}
          value={value}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={onChange}
          className={cn(
            inputVariants({ size, color }),
            leftIcon && 'pl-8',
            rightIcon && 'pr-8',
            isXL && 'pt-6 pb-2 placeholder-transparent',
            applyStatesClasses && statesClasses.join(' '),
            className
          )}
          ref={ref}
        />

        {rightIcon && (
          <div
            className={cn(
              'text-dark-500 absolute top-1/2 right-3 z-10 flex -translate-y-1/2 items-center justify-center',
              disabled && 'text-dark-200',
              rightIconClassName
            )}
          >
            {rightIcon}
          </div>
        )}
      </div>

      <label
        htmlFor={id}
        className={cn(
          'text-system-error mt-0 block h-0 overflow-clip text-xs transition-[height,margin-top] duration-(--duration-moderate)',
          error && 'mt-2 h-4'
        )}
        id={`${id}-error`}
      >
        {error}
      </label>
    </div>
  );
}) as (props: InputProps) => JSX.Element;
