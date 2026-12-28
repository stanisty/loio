import { tv, type VariantProps } from 'tailwind-variants';

export const loaderVariants = tv({
  base: 'animate-spin will-change-transform',
  variants: {
    size: {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-10 h-10',
      xl: 'w-16 h-16',
    },
    color: {
      white: 'text-content-inverse',
      dark: 'text-dark-500',
      green: 'text-green-500',
      gray: 'text-gray-500',
      danger: 'text-system-error',
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'dark',
  },
});

export type LoaderVariants = VariantProps<typeof loaderVariants>;
