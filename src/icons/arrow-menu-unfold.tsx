import type { Props } from './types';

export const ArrowMenuUnfoldIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_12537_14253)">
      <path
        d="M14 12V13.3333H2V12H14ZM11.6027 2.60266L14.6667 5.66666L11.6027 8.73066L10.66 7.78799L12.7813 5.66666L10.66 3.54533L11.6027 2.60266ZM8 7.33333V8.66666H2V7.33333H8ZM8 2.66666V3.99999H2V2.66666H8Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_12537_14253">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
