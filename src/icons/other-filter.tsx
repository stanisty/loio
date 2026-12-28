import type { Props } from './types';

export const OtherFilterIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_657_12958)">
      <path
        d="M9.33335 9.33333V13.3333L6.66669 14.6667V9.33333L2.66669 3.33333V2H13.3334V3.33333L9.33335 9.33333ZM4.26935 3.33333L8.00002 8.92933L11.7307 3.33333H4.26935Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_657_12958">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
