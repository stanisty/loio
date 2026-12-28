import { tv, type VariantProps } from 'tailwind-variants';

// @todo: migrate class-variance to tailwind-variants for better tw and slots support
export const buttonVariants = tv({
  base: [
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md',
    'transition-all disabled:pointer-events-none cursor-pointer transform-gpu',
    'border border-transparent',
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
    'outline-none focus-visible:outline-none',
    'focus-visible:ring-[3px]',
    'focus-visible:ring-ring',
    'focus-visible:ring-offset-1',
    'focus-visible:ring-offset-background',
    'font-medium text-xs',
  ],
  // @todo: this is out of sync with design already - we need to place and revise whole ui-kit setup
  variants: {
    variant: {
      dark: 'border-none bg-black-850 text-white hover:bg-black-750 disabled:opacity-50',
      black: 'border-dark-800 bg-dark-800 text-white hover:bg-dark-700 disabled:bg-dark-0 disabled:border-dark-0',
      mauve:
        'border-roles-mauve-mauve-1 bg-roles-mauve-mauve-1 text-dark-800 hover:bg-roles-mauve-mauve-2 disabled:bg-dark-0 disabled:border-dark-0',
      sky: 'border-sky-100 bg-sky-100 text-dark-700 hover:bg-sky-200 active:bg-sky-300 disabled:border-sky-100/50 disabled:bg-sky-100/50 disabled:text-dark-100',
      default:
        'border-grass-green-100 bg-grass-green-100 text-dark-800 hover:bg-grass-green-200 disabled:bg-tea-300 disabled:text-dark-100 disabled:border-tea-300',
      secondary:
        'border-grey-300 bg-grey-300 text-dark-800 hover:bg-grey-500 disabled:bg-grey-50 disabled:text-dark-100 disabled:border-grey-50',
      destructive:
        'border-system-error bg-system-error hover:bg-system-error-600 text-white disabled:bg-system-error-100 disabled:border-system-error-100',
      outline:
        'border-grey-600 bg-background text-dark-800 hover:bg-grey-200 hover:text-dark-700 disabled:border-grey-200 disabled:text-dark-100',
      ghost: 'bg-white text-dark-800 hover:bg-grey-300 disabled:text-dark-100',
      white:
        'bg-white text-dark-700 hover:text-celtic-blue-100 active:text-celtic-blue-200 disabled:text-dark-100 focus:text-celtic-blue-200',
      danger: 'border-grey-500 text-system-error hover:text-system-error-600',
      link: 'h-auto p-0 border-transparent bg-transparent text-celtic-blue-100 hover:bg-transparent hover:text-celtic-blue-200 hover:underline underline-offset-4',
      back: 'bg-white text-dark-800 hover:bg-grey-300 disabled:text-dark-100 rounded-full border-gray-300',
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
