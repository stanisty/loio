import type { Props } from './types';

export const ListCheckIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_657_12128)">
      <path
        d="M5.33333 2.66659H14V3.99992H5.33333V2.66659ZM2 2.33325H4V4.33325H2V2.33325ZM2 6.99992H4V8.99992H2V6.99992ZM2 11.6666H4V13.6666H2V11.6666ZM5.33333 7.33325H14V8.66659H5.33333V7.33325ZM5.33333 11.9999H14V13.3333H5.33333V11.9999Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_657_12128">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
