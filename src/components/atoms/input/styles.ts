import { cva } from 'class-variance-authority';

export const statesClasses = [
  'hover:ring-ring hover:ring-[1px] hover:border-ring',
  'focus:border-celtic-blue-100 focus:border',
  'focus-visible:ring-[3px]',
  'focus-visible:ring-ring',
  'focus-visible:ring-offset-1',
  'focus-visible:ring-offset-background',
];

export const inputVariants = cva(
  [
    'file:text-dark-800',
    'placeholder:text-dark-400 focus:placeholder:text-dark-100',
    'flex min-w-0 w-full rounded-md outline-none',
    'text-dark-800 text-sm ',
    'transition-all',
    'file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
    'aria-invalid:ring-orange-100 aria-invalid:border-system-error',
    'relative  border',
    'not-placeholder-shown:border-grey-800 not-placeholder-shown:border',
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
        default: 'bg-white border-grey-600',
        grey: 'bg-grey-300 border-grey-300',
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'default',
    },
  }
);
