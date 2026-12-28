import { cva } from 'class-variance-authority';

export const textareaVariants = cva(
  [
    'placeholder:text-content-secondary',
    'flex min-w-0 w-full rounded-md outline-none',
    'text-content-primary text-sm ',
    'transition-[color,background-color,border-color,box-shadow] duration-(--duration-normal) ease-standard',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'aria-invalid:ring-orange-100 aria-invalid:border-border-error',
    'hover:ring-focus-ring hover:ring-[1px] hover:border-focus-ring',
    'focus:border-border-focus focus:border',
    'focus-visible:ring-[3px]',
    'focus-visible:ring-focus-ring',
    'focus-visible:ring-offset-1',
    'focus-visible:ring-offset-focus-ring-offset',
    'relative  border',
    'not-placeholder-shown:border-border-strong not-placeholder-shown:border',
    'px-4 py-2',
  ],
  {
    variants: {
      color: {
        default: 'bg-surface-default border-border-muted',
        grey: 'bg-surface-sunken border-surface-sunken',
      },
    },
    defaultVariants: {
      color: 'default',
    },
  }
);
