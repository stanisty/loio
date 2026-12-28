import { cva } from 'class-variance-authority';

export const statesClasses = [
  'hover:ring-focus-ring hover:ring-[1px] hover:border-focus-ring',
  'focus:border-border-focus focus:border',
  'focus-visible:ring-[3px]',
  'focus-visible:ring-focus-ring',
  'focus-visible:ring-offset-1',
  'focus-visible:ring-offset-focus-ring-offset',
];

export const inputVariants = cva(
  [
    'file:text-content-primary',
    'placeholder:text-content-secondary focus:placeholder:text-content-disabled',
    'flex min-w-0 w-full rounded-md outline-none',
    'text-content-primary text-sm ',
    'transition-[color,background-color,border-color,box-shadow] duration-(--duration-normal) ease-standard',
    'file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'aria-invalid:ring-orange-100 aria-invalid:border-border-error',
    'relative  border',
    'not-placeholder-shown:border-border-strong not-placeholder-shown:border',
  ],
  {
    variants: {
      size: {
        xl: 'h-13 px-4 py-2 text-base',
        lg: 'h-11 px-4 py-3',
        md: 'h-10 px-4 py-3',
        sm: 'h-9 px-4 py-2',
      },
      color: {
        default: 'bg-surface-default border-border-default',
        grey: 'bg-surface-sunken border-surface-sunken',
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'default',
    },
  }
);
