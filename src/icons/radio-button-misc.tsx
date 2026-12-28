import type { Props } from './types';

export const RadioButtonMiscIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_12700_6398)">
      <path
        d="M6 11C3.2385 11 1 8.7615 1 6C1 3.2385 3.2385 1 6 1C8.7615 1 11 3.2385 11 6C11 8.7615 8.7615 11 6 11Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_12700_6398">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
