import type { Props } from './types';

export const MenuIcon = ({ color = '#0A0A0A', ...props }: Props) => (
  <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_300_65)">
      <path
        d="M2.5 2.66667H14.5V4.00001H2.5V2.66667ZM2.5 7.33334H14.5V8.66667H2.5V7.33334ZM2.5 12H14.5V13.3333H2.5V12Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_300_65">
        <rect width="16" height="16" fill="white" transform="translate(0.5)" />
      </clipPath>
    </defs>
  </svg>
);
