import type { Props } from './types';

export const FontSize2Icon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_12700_4577)">
      <path d="M5 3V10.5H4V3H1V2H8V3H5ZM9 7V10.5H8V7H6.5V6H10.5V7H9Z" fill={color} />
    </g>
    <defs>
      <clipPath id="clip0_12700_4577">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
