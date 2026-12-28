import type { Props } from './types';

export const BaseCheckIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none" {...props}>
    <g clipPath="url(#clip0_2671_10994)">
      <path d="m5 7.586 4.596-4.597.707.707L5 9 1.818 5.818l.707-.707z" fill={color} />
    </g>
    <defs>
      <clipPath id="clip0_2671_10994">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
