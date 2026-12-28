import type { Props } from './types';

export const Globe = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_8060_8736)">
      <path
        d="M14.6666 7.99992C14.6666 11.6818 11.6818 14.6666 7.99992 14.6666M14.6666 7.99992C14.6666 4.31802 11.6818 1.33325 7.99992 1.33325M14.6666 7.99992H1.33325M7.99992 14.6666C4.31802 14.6666 1.33325 11.6818 1.33325 7.99992M7.99992 14.6666C6.28807 12.8691 5.33325 10.4821 5.33325 7.99992C5.33325 5.51775 6.28807 3.13069 7.99992 1.33325M7.99992 14.6666C9.71176 12.8691 10.6666 10.4821 10.6666 7.99992C10.6666 5.51775 9.71176 3.13069 7.99992 1.33325M1.33325 7.99992C1.33325 4.31802 4.31802 1.33325 7.99992 1.33325"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_8060_8736">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
