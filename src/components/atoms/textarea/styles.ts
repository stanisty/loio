import { cva } from 'class-variance-authority';

export const textareaVariants = cva(
  [
    'placeholder:text-dark-400',
    'flex min-w-0 w-full rounded-md outline-none',
    'text-dark-800 text-sm ',
    'transition-all',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
    'aria-invalid:ring-orange-100 aria-invalid:border-system-error',
    'hover:ring-ring hover:ring-[1px] hover:border-ring',
    'focus:border-celtic-blue-100 focus:border',
    'focus-visible:ring-[3px]',
    'focus-visible:ring-ring',
    'focus-visible:ring-offset-1',
    'focus-visible:ring-offset-background',
    'relative  border',
    'not-placeholder-shown:border-grey-800 not-placeholder-shown:border',
    'px-4 py-2',
  ],
  {
    variants: {
      color: {
        default: 'bg-white border-grey-500',
        grey: 'bg-grey-300 border-grey-300',
      },
    },
    defaultVariants: {
      color: 'default',
    },
  }
);
