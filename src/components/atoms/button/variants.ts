import { tv, type VariantProps } from 'tailwind-variants';

// @todo: migrate class-variance to tailwind-variants for better tw and slots support
export const buttonVariants = tv({
  base: [
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md',
    'transition-[color,background-color,border-color,box-shadow,opacity] duration-(--duration-normal) ease-standard cursor-pointer transform-gpu',
    'border border-transparent',
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
    'outline-none focus-visible:outline-none',
    'focus-visible:ring-[3px]',
    'focus-visible:ring-focus-ring',
    'focus-visible:ring-offset-1',
    'focus-visible:ring-offset-focus-ring-offset',
    'disabled:cursor-not-allowed',
    'font-medium text-xs',
  ],
  // @todo: this is out of sync with design already - we need to place and revise whole ui-kit setup
  variants: {
    variant: {
      dark: 'border-none bg-black-850 text-content-inverse hover:bg-black-750 active:bg-black-600 disabled:opacity-50',
      black:
        'border-surface-inverse bg-surface-inverse text-content-inverse hover:bg-dark-700 active:bg-dark-600 disabled:bg-dark-0 disabled:border-dark-0',
      mauve:
        'border-roles-mauve-mauve-1 bg-roles-mauve-mauve-1 text-content-primary hover:bg-roles-mauve-mauve-2 active:bg-roles-mauve-mauve-2 disabled:bg-dark-0 disabled:border-dark-0',
      sky: 'border-sky-100 bg-sky-100 text-dark-700 hover:bg-sky-200 active:bg-sky-300 disabled:border-sky-100/50 disabled:bg-sky-100/50 disabled:text-content-disabled',
      default:
        'border-action-primary bg-action-primary text-action-primary-foreground hover:bg-action-primary-hover active:bg-action-primary-pressed disabled:bg-action-primary-disabled disabled:text-content-disabled disabled:border-action-primary-disabled',
      secondary:
        'border-action-secondary bg-action-secondary text-action-secondary-foreground hover:bg-action-secondary-hover active:bg-action-secondary-pressed disabled:bg-surface-disabled disabled:text-content-disabled disabled:border-surface-disabled',
      destructive:
        'border-action-danger bg-action-danger hover:bg-action-danger-hover active:bg-action-danger-pressed text-action-danger-foreground disabled:bg-status-error-muted disabled:border-status-error-muted',
      outline:
        'border-border-default bg-surface-default text-content-primary hover:bg-surface-muted hover:text-dark-700 active:bg-action-secondary disabled:border-surface-muted disabled:text-content-disabled',
      ghost:
        'bg-surface-default text-content-primary hover:bg-action-ghost-hover active:bg-action-ghost-pressed disabled:text-content-disabled',
      white:
        'bg-surface-default text-dark-700 hover:text-content-link active:text-content-link-pressed disabled:text-content-disabled focus:text-content-link-pressed',
      danger:
        'border-border-muted text-status-error hover:text-status-error-strong active:text-status-error-strong',
      link: 'h-auto p-0 border-transparent bg-transparent text-content-link hover:bg-transparent hover:text-content-link-pressed active:text-content-link-pressed hover:underline underline-offset-4',
      back: 'bg-surface-default text-content-primary hover:bg-action-ghost-hover active:bg-action-ghost-pressed disabled:text-content-disabled rounded-full border-border-default',
    },
    size: {
      xl: 'h-16 px-8 gap-2 text-xl',
      lg: 'h-11 px-6 py-3 text-sm',
      default: 'h-9 py-2 px-4 text-sm',
      sm: 'h-8 py-2 px-3',
      xs: 'h-6 py-1 px-3',
      icon: 'size-9',
      'icon-sm': 'size-8',
      'icon-xs': 'size-6',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;
