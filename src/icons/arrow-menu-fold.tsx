import type { Props } from './types';

export const ArrowMenuFoldIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_12537_32497)">
      <path
        d="M14.0007 12V13.3333H2.00065V12H14.0007ZM4.39798 2.60266L5.34065 3.54533L3.21932 5.66666L5.34065 7.78799L4.39798 8.73066L1.33398 5.66666L4.39798 2.60266ZM14.0007 7.33333V8.66666H8.00065V7.33333H14.0007ZM14.0007 2.66666V3.99999H8.00065V2.66666H14.0007Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_12537_32497">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
