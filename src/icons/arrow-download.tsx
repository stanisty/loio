import type { Props } from './types';

export const ArrowDownloadIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_686_6603)">
      <path
        d="M2 12.6666H14V14H2V12.6666ZM8.66667 8.78131L12.714 4.73331L13.6567 5.67598L8 11.3333L2.34333 5.67665L3.286 4.73331L7.33333 8.77998V1.33331H8.66667V8.78131Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_686_6603">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
