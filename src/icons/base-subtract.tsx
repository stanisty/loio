import type { Props } from './types';

export const BaseSubtractIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M3.33333 7.33333H12.6667V8.66667H3.33333V7.33333Z" fill={color} />
  </svg>
);
