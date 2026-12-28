'use client';

import { Command as CommandPrimitive } from 'cmdk';
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

import { Popover, PopoverAnchor, PopoverContent } from '@/components/atoms/popover';
import { CheckIcon } from '@/icons';
import { cn } from '@/lib/utils';

export interface ComboboxOption {
  value: string;
  label?: string;
  disabled?: boolean;
  keywords?: string[];
}

type DataAttributes = {
  [key: `data-${string}`]: string | boolean | undefined;
};

type ComboboxContentProps = Omit<ComponentProps<typeof PopoverContent>, 'children'> & DataAttributes;

const comboboxVariants = tv({
  slots: {
    root: [
      'font-main relative flex h-9 min-w-0 items-center rounded-md border transition-[border-color,box-shadow,background-color] duration-(--duration-normal) ease-standard outline-none',
      'border-transparent bg-dark-600 text-white-1000',
      '[&:hover:not(:focus-within):not([data-state=open]):not([data-invalid=true]):not([data-disabled=true])]:ring-2 [&:hover:not(:focus-within):not([data-state=open]):not([data-invalid=true]):not([data-disabled=true])]:ring-celtic-blue-100',
      'focus-within:border-sky-100 focus-within:shadow-focus-dark focus-within:ring-[3px] focus-within:ring-focus-ring',
      'data-[state=open]:border-sky-100 data-[state=open]:shadow-focus-dark',
      'data-[invalid=true]:border-border-error-muted data-[invalid=true]:shadow-none',
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:border-transparent data-[disabled=true]:bg-dark-600 data-[disabled=true]:text-white-1000 data-[disabled=true]:opacity-50 data-[disabled=true]:shadow-none',
    ],
    input: [
      'h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-normal text-white-1000 outline-none placeholder:text-white-750',
      'disabled:cursor-not-allowed disabled:placeholder:text-white-1000',
    ],
    trigger: [
      'flex h-full shrink-0 items-center justify-center rounded-r-md px-3 text-white-500 outline-none hover:text-white-1000 data-[open=true]:text-white-1000 cursor-pointer',
      'focus-visible:ring-[3px] focus-visible:ring-focus-ring',
      'disabled:cursor-not-allowed disabled:opacity-50',
    ],
    triggerIcon: ['size-4'],
    content: ['max-h-100 overflow-hidden rounded-md p-1 outline-none'],
    list: [
      'max-h-[calc(25rem-0.5rem)] overflow-y-auto overscroll-contain scroll-py-1',
      '[scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full',
      '[scrollbar-color:var(--color-dark-300)_transparent] [&::-webkit-scrollbar-thumb]:bg-dark-600 hover:[&::-webkit-scrollbar-thumb]:bg-dark-600',
    ],
    item: [
      'group relative flex h-8 cursor-pointer items-center gap-2 rounded-sm px-2 text-sm font-medium outline-none select-none',
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
      'text-white-1000 hover:bg-dark-600 hover:text-white-1000 data-[selected=true]:bg-dark-600 data-[selected=true]:text-white-1000',
    ],
    itemIndicator: [
      'pointer-events-none absolute right-2 flex size-3 items-center justify-center text-grass-green-100 group-hover:text-grass-green-300 group-data-[selected=true]:text-grass-green-300',
    ],
    empty: ['px-2 py-2 text-sm font-medium text-white-500'],
    selectedItem: ['text-grass-green-100 hover:text-grass-green-300 data-[selected=true]:text-grass-green-300'],
    popup: ['border border-white-250 bg-dark-700 text-white-1000'],
  },
});

export type ComboboxProps = Omit<ComponentProps<'input'>, 'onChange' | 'value'> &
  VariantProps<typeof comboboxVariants> & {
    value: string;
    selectedValue?: string;
    options: readonly ComboboxOption[];
    onValueChange: (value: string) => void;
    shouldFilter?: boolean;
    emptyLabel?: string;
    invalid?: boolean;
    rootClassName?: string;
    inputClassName?: string;
    triggerClassName?: string;
    contentClassName?: string;
    listClassName?: string;
    itemClassName?: string;
    contentProps?: ComboboxContentProps;
    renderOption?: (option: ComboboxOption) => ReactNode;
  };

const getOptionLabel = (option: ComboboxOption): string => option.label ?? option.value;

const ChevronsUpDownIcon = (props: ComponentProps<'svg'>) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M4.66675 9.99996L8.00008 13.3333L11.3334 9.99996M4.66675 5.99996L8.00008 2.66663L11.3334 5.99996"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const optionMatchesQuery = (option: ComboboxOption, query: string): boolean => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) return true;

  const searchTerms = [option.value, option.label, ...(option.keywords ?? [])];

  return searchTerms.some((term) => term?.toLocaleLowerCase().includes(normalizedQuery));
};

export const Combobox = (props: ComboboxProps) => {
  const {
    value,
    selectedValue,
    options,
    onValueChange,
    emptyLabel = 'No results found.',
    placeholder,
    disabled,
    invalid,
    shouldFilter = true,
    rootClassName,
    inputClassName,
    triggerClassName,
    contentClassName,
    listClassName,
    itemClassName,
    contentProps,
    renderOption,
    onFocus,
    onBlur,
    onKeyDown,
    onClick,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    id,
    ...inputProps
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listboxId = `${inputId}-listbox`;

  const rootRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [anchorWidth, setAnchorWidth] = useState<number>();

  const inputRef = useRef<HTMLInputElement | null>(null);
  const preventOpenOnNextFocusRef = useRef(false);
  const plainInputModeRef = useRef(false);

  const styles = comboboxVariants();

  const selectedIndicatorValue = selectedValue ?? (value.trim().length > 0 ? value : undefined);

  const selectedOptionValue = useMemo(() => {
    return options.find((option) => option.value === selectedIndicatorValue)?.value;
  }, [selectedIndicatorValue, options]);

  const filteredOptions = useMemo(() => {
    if (!shouldFilter) return options;

    return options.filter((option) => optionMatchesQuery(option, value));
  }, [options, shouldFilter, value]);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const updateAnchorWidth = () => setAnchorWidth(root.offsetWidth);

    updateAnchorWidth();

    const resizeObserver = new ResizeObserver(updateAnchorWidth);
    resizeObserver.observe(root);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (disabled) {
      setOpen(false);
    }
  }, [disabled]);

  useLayoutEffect(() => {
    const input = inputRef.current;

    if (!input) return;

    const syncExpandedState = () => {
      const expandedState = open ? 'true' : 'false';

      if (input.getAttribute('aria-expanded') !== expandedState) {
        input.setAttribute('aria-expanded', expandedState);
      }
    };

    syncExpandedState();

    const mutationObserver = new MutationObserver(syncExpandedState);
    mutationObserver.observe(input, { attributes: true, attributeFilter: ['aria-expanded'] });

    return () => mutationObserver.disconnect();
  }, [open]);

  const focusInputAtEnd = useCallback(() => {
    window.requestAnimationFrame(() => {
      const input = inputRef.current;

      if (!input) return;

      input.focus();

      const inputEnd = input.value.length;
      input.setSelectionRange(inputEnd, inputEnd);
    });
  }, []);

  const openOptions = useCallback(() => {
    plainInputModeRef.current = false;
    setOpen(true);
  }, []);

  const handleInputValueChange = useCallback(
    (nextValue: string) => {
      plainInputModeRef.current = true;
      setOpen(false);
      onValueChange(nextValue);
    },
    [onValueChange]
  );

  const handleOptionSelect = useCallback(
    (nextValue: string) => {
      preventOpenOnNextFocusRef.current = true;
      plainInputModeRef.current = false;
      onValueChange(nextValue);
      setOpen(false);
      focusInputAtEnd();
    },
    [focusInputAtEnd, onValueChange]
  );

  const handleTriggerPointerDown = useCallback((event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
  }, []);

  const handleTriggerClick = useCallback(() => {
    if (disabled) return;

    const nextOpen = !open;

    if (!nextOpen) {
      preventOpenOnNextFocusRef.current = document.activeElement !== inputRef.current;
    } else {
      plainInputModeRef.current = false;
    }

    setOpen(nextOpen);
    focusInputAtEnd();
  }, [disabled, focusInputAtEnd, open]);

  const handleInputClick = useCallback(
    (event: MouseEvent<HTMLInputElement>) => {
      if (!disabled) {
        openOptions();
      }

      onClick?.(event);
    },
    [disabled, onClick, openOptions]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && plainInputModeRef.current) {
        event.preventDefault();
        event.stopPropagation();
        onKeyDown?.(event);

        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        openOptions();
      }

      if (event.key === 'Escape') {
        setOpen(false);
      }

      onKeyDown?.(event);
    },
    [onKeyDown, openOptions]
  );

  const handleInteractOutside = useCallback<NonNullable<ComboboxContentProps['onInteractOutside']>>(
    (event) => {
      const target = event.target;

      if (target instanceof Node && rootRef.current?.contains(target)) {
        event.preventDefault();
      }

      contentProps?.onInteractOutside?.(event);
    },
    [contentProps]
  );

  const contentStyle: CSSProperties = {
    minWidth: anchorWidth,
    ...contentProps?.style,
  };

  return (
    <CommandPrimitive shouldFilter={false} loop label={ariaLabel} className="contents">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <div
            ref={rootRef}
            data-state={open ? 'open' : 'closed'}
            data-invalid={invalid ? 'true' : undefined}
            data-disabled={disabled ? 'true' : undefined}
            className={cn(styles.root(), rootClassName)}
          >
            <CommandPrimitive.Input
              {...inputProps}
              id={inputId}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              aria-controls={open ? listboxId : undefined}
              aria-expanded={open}
              aria-invalid={invalid || undefined}
              ref={inputRef}
              value={value}
              disabled={disabled}
              placeholder={placeholder}
              onValueChange={handleInputValueChange}
              onFocus={(event) => {
                if (preventOpenOnNextFocusRef.current) {
                  preventOpenOnNextFocusRef.current = false;
                  onFocus?.(event);

                  return;
                }

                if (!disabled) {
                  openOptions();
                }

                onFocus?.(event);
              }}
              onBlur={onBlur}
              onClick={handleInputClick}
              onKeyDown={handleKeyDown}
              className={cn(styles.input(), inputClassName)}
            />

            <button
              type="button"
              aria-label="Show options"
              aria-controls={open ? listboxId : undefined}
              aria-expanded={open}
              data-open={open ? 'true' : undefined}
              disabled={disabled}
              onPointerDown={handleTriggerPointerDown}
              onClick={handleTriggerClick}
              className={cn(styles.trigger(), triggerClassName)}
            >
              <ChevronsUpDownIcon color="currentColor" className={styles.triggerIcon()} />
            </button>
          </div>
        </PopoverAnchor>

        <PopoverContent
          {...contentProps}
          align={contentProps?.align ?? 'start'}
          side={contentProps?.side ?? 'bottom'}
          sideOffset={contentProps?.sideOffset ?? 12}
          onOpenAutoFocus={(event) => event.preventDefault()}
          onInteractOutside={handleInteractOutside}
          style={contentStyle}
          className={cn(styles.content(), styles.popup(), contentClassName, contentProps?.className)}
        >
          <CommandPrimitive.List id={listboxId} className={cn(styles.list(), listClassName)}>
            {filteredOptions.length === 0 ? (
              <CommandPrimitive.Empty className={styles.empty()}>{emptyLabel}</CommandPrimitive.Empty>
            ) : (
              filteredOptions.map((option) => {
                const label = getOptionLabel(option);
                const isSelected = selectedOptionValue === option.value;

                return (
                  <CommandPrimitive.Item
                    key={option.value}
                    value={option.value}
                    keywords={option.keywords}
                    disabled={option.disabled}
                    data-current={isSelected ? 'true' : undefined}
                    onSelect={handleOptionSelect}
                    className={cn(styles.item(), isSelected && styles.selectedItem(), itemClassName)}
                  >
                    {renderOption ? renderOption(option) : <span className="truncate">{label}</span>}
                    {isSelected && (
                      <span aria-hidden="true" className={styles.itemIndicator()}>
                        <CheckIcon className="size-3" />
                      </span>
                    )}
                  </CommandPrimitive.Item>
                );
              })
            )}
          </CommandPrimitive.List>
        </PopoverContent>
      </Popover>
    </CommandPrimitive>
  );
};
