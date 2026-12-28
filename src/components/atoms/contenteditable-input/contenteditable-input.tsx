"use client";

import { cva, type VariantProps } from 'class-variance-authority';
import React, { useEffect, forwardRef, useCallback, useRef } from 'react';
import {
  type ReactElement,
  type ClipboardEventHandler,
  type ComponentProps,
  type FocusEventHandler,
  type HTMLAttributes,
  type MutableRefObject,
  type RefCallback
} from 'react';

import { cn } from '@/lib/utils.ts';

type HTMLInputProps = ComponentProps<'input'>;

// Outer wrapper: border, background, padding, height, interactive states.
// Uses focus-within so the ring shows when the inner contenteditable is focused.
const wrapperVariants = cva(
  [
    'relative flex min-w-0 w-full items-center rounded-md border transition-[border-color,box-shadow,background-color] duration-(--duration-normal) ease-standard cursor-text',
    '[&:hover:not(:focus-within)]:ring-ring [&:hover:not(:focus-within)]:ring-[1px]',
    'focus-within:border-celtic-blue-100 focus-within:ring-[3px] focus-within:ring-ring focus-within:ring-offset-1 focus-within:ring-offset-background',
    'aria-invalid:ring-orange-100 aria-invalid:border-system-error',
  ],
  {
    variants: {
      size: {
        xl: 'h-13 px-4 text-base',
        lg: 'h-11 px-4',
        md: 'h-10 px-4',
        sm: 'h-9 px-4',
      },
      color: {
        default: 'bg-surface-default border-grey-500',
        grey: 'bg-grey-300 border-grey-300',
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'default',
    },
  }
);

export type ContenteditableInputProps = VariantProps<typeof wrapperVariants> & Omit<HTMLInputProps, 'onChange' | 'onFocus' | 'onBlur' | 'onSelect' | 'size' | 'color'> & {
  onChange?: (value: string) => void;
  onFocus?: FocusEventHandler<HTMLDivElement>;
  onBlur?: FocusEventHandler<HTMLDivElement>;
  inputMode?: HTMLAttributes<HTMLDivElement>['inputMode'];
  value?: string;
  error?: string;
  containerRef?: MutableRefObject<HTMLDivElement | null> | RefCallback<HTMLDivElement>;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
};

export const ContenteditableInput = forwardRef<HTMLDivElement, ContenteditableInputProps>(
  (props, ref) => {
    const {
      value,
      onChange,
      onBlur,
      onFocus,
      placeholder,
      required,
      error,
      size,
      color,
      disabled,
      className,
      inputMode,
      containerRef,
      ...ariaProps
    } = props;

    const isEmpty = !(value ?? '');
    const showPlaceholder = isEmpty && !!placeholder;

    const innerRef = useRef<HTMLDivElement | null>(null);

    const combinedInnerRef = useCallback(
      (el: HTMLDivElement | null) => {
        innerRef.current = el;
        if (typeof ref === 'function') {
          ref(el);
        } else if (ref) {
          ref.current = el;
        }
      },
      [ref]
    );

    const outerCombinedRef = useCallback(
      (el: HTMLDivElement | null) => {
        if (typeof containerRef === 'function') {
          containerRef(el);
        } else if (containerRef) {
          containerRef.current = el;
        }
      },
      [containerRef]
    );

    const moveCursorToEnd = useCallback((el: HTMLDivElement) => {
      const range = document.createRange();
      const sel = window.getSelection();
      range.selectNodeContents(el);
      range.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(range);
      el.scrollLeft = el.scrollWidth;
    }, []);

    // Sync external value changes into DOM.
    // The el.textContent !== next check prevents churning the DOM when the user
    // is typing (onChange keeps value in sync, so they stay equal).
    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;
      const next = value ?? '';
      if (el.textContent !== next) {
        el.textContent = next;
        if (document.activeElement === el) {
          moveCursorToEnd(el);
        }
      }
    }, [value, moveCursorToEnd]);

    const handlePaste: ClipboardEventHandler<HTMLDivElement> = useCallback((e) => {
      e.preventDefault();

      const text = e.clipboardData.getData("text/plain");
      const selection = window?.getSelection() ?? null;

      if (!selection || selection.rangeCount === 0) return;

      const range = selection.getRangeAt(0);

      range.deleteContents();

      const textNode = document.createTextNode(text);
      range.insertNode(textNode);

      range.setStartAfter(textNode);
      range.setEndAfter(textNode);

      selection.removeAllRanges();
      selection.addRange(range);

      const el = innerRef.current;
      if (el) moveCursorToEnd(el);

      onChange?.(el?.textContent ?? '');
    }, [onChange, moveCursorToEnd]);

    const handleBlur: React.FocusEventHandler<HTMLDivElement> = useCallback((e) => {
      e.target.scrollLeft = 0
      onBlur?.(e);
    }, [onBlur]);

    const focusByClick = useRef(false);

    const handleMouseDown: React.MouseEventHandler = useCallback((e) => {
      if (document.activeElement !== innerRef.current) {
        focusByClick.current = true;
      }

      if (e.target !== innerRef.current) {
        e.preventDefault();
        innerRef.current?.focus();
      }
    }, []);

    const handleFocus: React.FocusEventHandler<HTMLDivElement> = useCallback((e) => {
      if (!focusByClick.current) {
        moveCursorToEnd(e.target);
      }
      focusByClick.current = false;
      onFocus?.(e);
    }, [onFocus, moveCursorToEnd]);

    const handleInput: React.InputEventHandler<HTMLDivElement> = useCallback((e) => {
      const el = e.currentTarget;
      const text = el.textContent ?? '';
      // Remove leftover <br> nodes browsers insert when all text is deleted,
      // so the CSS :empty selector fires and the placeholder reappears.
      if (!text && el.innerHTML !== '') {
        el.innerHTML = '';
      }
      onChange?.(text);
    }, [onChange]);

    const handleKeydown: React.KeyboardEventHandler<HTMLDivElement> = useCallback((e) => {
      if (e.key === 'Enter') e.preventDefault();
    }, [])

    return (
      <div className="w-full">
        {/* Outer div owns the border, padding and interactive ring states */}
        <div
          ref={outerCombinedRef}
          aria-invalid={error ? true : undefined}
          onMouseDown={handleMouseDown}
          className={cn(
            wrapperVariants({ size, color }),
            showPlaceholder && 'border-grey-600',
            disabled && 'pointer-events-none cursor-not-allowed opacity-50',
            className
          )}
        >
          {isEmpty && placeholder && (
            <span className="text-dark-400 pointer-events-none absolute inset-4 flex items-center text-sm">
              {placeholder}
              {required && <span className="text-system-error ml-0.5">*</span>}
            </span>
          )}
          {/* The inner div is the actual editable surface, clipped to the content area */}
          <div
            ref={combinedInnerRef}
            role="textbox"
            contentEditable={!disabled}
            suppressContentEditableWarning
            aria-invalid={error ? true : undefined}
            aria-disabled={disabled}
            aria-multiline={false}
            inputMode={inputMode}
            className={cn('text-dark-800 w-full text-sm outline-none', 'overflow-hidden whitespace-nowrap')}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onInput={handleInput}
            onPaste={handlePaste}
            onKeyDown={handleKeydown}
            {...ariaProps}
          />
          {props.leftIcon && <div className="absolute top-0 left-2 flex h-full items-center">{props.leftIcon}</div>}
          {props.rightIcon && <div className="absolute top-0 right-2 flex h-full items-center">{props.rightIcon}</div>}
        </div>
        {error && <span className="text-system-error mt-1 text-xs">{error}</span>}
      </div>
    );
  }
) as (props: ContenteditableInputProps) => ReactElement;
