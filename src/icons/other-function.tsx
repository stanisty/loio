import type { Props } from './types';

export const OtherFunctionIcon = ({ color = 'black', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_657_12123)">
      <path
        d="M2 2H7.33333V7.33333H2V2ZM2 8.66667H7.33333V14H2V8.66667ZM8.66667 2H14V7.33333H8.66667V2ZM8.66667 8.66667H14V14H8.66667V8.66667Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_657_12123">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
