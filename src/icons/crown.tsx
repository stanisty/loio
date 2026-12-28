import type { Props } from './types';

export const CrownIcon = ({ color = 'black', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_633_5925)">
      <path
        d="M1.33334 12.6666H14.6667V13.9999H1.33334V12.6666ZM1.33334 3.33325L4.66668 5.66659L8.00001 1.33325L11.3333 5.66659L14.6667 3.33325V11.3333H1.33334V3.33325ZM2.66668 5.89392V9.99992H13.3333V5.89392L11.0533 7.48992L8.00001 3.51992L4.94668 7.48992L2.66668 5.89325V5.89392Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_633_5925">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
