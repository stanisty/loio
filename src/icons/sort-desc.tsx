import type { Props } from './types';

export const SortDescIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g opacity="0.5" clipPath="url(#clip0_936_9954)">
      <path
        d="M13.3333 2.66669V10.6667H15.3333L12.6667 14L10 10.6667H12V2.66669H13.3333ZM8 12V13.3334H2V12H8ZM9.33333 7.33335V8.66669H2V7.33335H9.33333ZM9.33333 2.66669V4.00002H2V2.66669H9.33333Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_936_9954">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
