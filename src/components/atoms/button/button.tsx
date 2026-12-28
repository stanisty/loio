'use client';

import { forwardRef, type ComponentProps, type ReactNode, useRef } from 'react';
import { Slot } from '@radix-ui/react-slot';

import { cn } from '@/lib/utils';
import { Loader, type LoaderVariants } from '../loader';
import { type ButtonVariants, buttonVariants } from './variants';

const DEFAULT_EVENT_DEBOUNCE_WAIT = 350;

const DEBOUNCED_BUTTON_EVENTS = [
  'onClick',
  'onDoubleClick',
  'onMouseDown',
  'onMouseUp',
  'onPointerDown',
  'onPointerUp',
  'onPointerCancel',
  'onTouchStart',
  'onTouchEnd',
  'onTouchCancel',
  'onKeyDown',
  'onKeyUp',
] as const;

type DebouncedButtonEventName = (typeof DEBOUNCED_BUTTON_EVENTS)[number];

type EventDebounceConfig = {
  enabled?: boolean;
  wait?: number;
  events?: readonly DebouncedButtonEventName[];
};

type ButtonEventHandler = (...args: unknown[]) => unknown;

type ButtonEventProps = Partial<Record<DebouncedButtonEventName, unknown>>;

type ResolvedEventDebounceConfig = {
  enabled: boolean;
  wait: number;
  events: readonly DebouncedButtonEventName[];
};

const resolveEventDebounceConfig = (config: EventDebounceConfig | undefined): ResolvedEventDebounceConfig => {
  const wait = config?.wait ?? DEFAULT_EVENT_DEBOUNCE_WAIT;

  return {
    enabled: config?.enabled !== false && wait > 0,
    wait,
    events: config?.events ?? DEBOUNCED_BUTTON_EVENTS,
  };
};

const suppressEvent = (event: unknown) => {
  if (!event || typeof event !== 'object') return;

  const maybeEvent = event as {
    preventDefault?: () => void;
    stopPropagation?: () => void;
  };

  maybeEvent.preventDefault?.();
  maybeEvent.stopPropagation?.();
};

const shouldDebounceEvent = (eventName: DebouncedButtonEventName, config: ResolvedEventDebounceConfig) => {
  return config.enabled && config.events.includes(eventName);
};

const useDebouncedButtonEventProps = <TProps extends ButtonEventProps>(
  props: TProps,
  config: EventDebounceConfig | undefined
): TProps => {
  const propsRef = useRef<ButtonEventProps>(props);
  const configRef = useRef(resolveEventDebounceConfig(config));
  const blockedUntilRef = useRef<Partial<Record<DebouncedButtonEventName, number>>>({});
  const wrappersRef = useRef<Partial<Record<DebouncedButtonEventName, ButtonEventHandler>>>({});

  propsRef.current = props;
  configRef.current = resolveEventDebounceConfig(config);

  const result = { ...props };

  for (const eventName of DEBOUNCED_BUTTON_EVENTS) {
    if (typeof props[eventName] !== 'function') continue;

    if (!wrappersRef.current[eventName]) {
      wrappersRef.current[eventName] = (...args: unknown[]) => {
        const config = configRef.current;
        const handler = propsRef.current[eventName] as ButtonEventHandler | undefined;

        if (!handler) return;

        if (!shouldDebounceEvent(eventName, config)) {
          return handler(...args);
        }

        const now = Date.now();
        const blockedUntil = blockedUntilRef.current[eventName] ?? 0;

        if (now < blockedUntil) {
          suppressEvent(args[0]);
          return;
        }

        blockedUntilRef.current[eventName] = now + config.wait;

        return handler(...args);
      };
    }

    result[eventName] = wrappersRef.current[eventName] as TProps[typeof eventName];
  }

  return result;
};

export type Props = ComponentProps<'button'> &
  ButtonVariants & {
    asChild?: boolean;
    eventDebounce?: EventDebounceConfig;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

const LOADER_COLORS: Record<
  Exclude<ButtonVariants['variant'], undefined>,
  Exclude<LoaderVariants['color'], undefined>
> = {
  dark: 'white',
  black: 'white',
  default: 'dark',
  secondary: 'dark',
  destructive: 'white',
  outline: 'dark',
  ghost: 'dark',
  mauve: 'dark',
  sky: 'dark',
  white: 'dark',
  danger: 'danger',
  link: 'dark',
  back: 'dark',
} as const;

export const Button = forwardRef<HTMLButtonElement, Props>((props, ref) => {
  const {
    className,
    variant = 'default',
    size,
    asChild = false,
    disabled,
    loading,
    children,
    leftIcon,
    rightIcon,
    eventDebounce,
    ...rest
  } = props;

  const Comp = asChild ? Slot : 'button';
  const debouncedRest = useDebouncedButtonEventProps(rest, eventDebounce);

  const renderLeftIcon = () => {
    if (!loading && !leftIcon) return;

    if (loading) return <Loader color={LOADER_COLORS[variant || 'default']} />;

    return leftIcon;
  };

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-disabled={disabled || loading}
      aria-busy={loading || undefined}
      ref={ref}
      {...debouncedRest}
    >
      {asChild ? (
        children
      ) : (
        <>
          {renderLeftIcon()}
          {children}
          {rightIcon}
        </>
      )}
    </Comp>
  );
}) as (props: Props) => JSX.Element;
