import type { Props } from './types';

export const XIcon = ({ color = 'currentColor', ...rest }: Props) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_843_1103)" {...rest}>
      <path
        d="M8.51373 11.0499L3.36588 4.16669H7.33345L10.7083 8.67917L14.8852 4.16669H16.0511L11.2292 9.37582L16.6667 16.6462H12.6991L9.03466 11.7465L4.49926 16.6462H3.33337L8.51373 11.0499Z"
        fill={color}
        stroke={color}
        strokeWidth="0.3"
      />
    </g>
    <defs>
      <clipPath id="clip0_843_1103">
        <rect width="20" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
