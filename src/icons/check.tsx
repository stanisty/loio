import type { Props } from './types';

export const CheckIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none" {...props}>
    <path d="M17 1L6 12L1 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
