import type { Props } from './types';

export const BaseSpamIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_1246_518)">
      <path
        d="M11.6665 1.66675L15.3332 8.00008L11.6665 14.3334H4.33317L0.666504 8.00008L4.33317 1.66675H11.6665ZM7.33317 10.0001V11.3334H8.6665V10.0001H7.33317ZM7.33317 4.66675V8.66675H8.6665V4.66675H7.33317Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_1246_518">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
