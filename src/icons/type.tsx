'use client';

import type { Props } from './types';

export const TypeIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none" {...props}>
    <path
      d="M0.700195 2.69995V0.699951H11.3669V2.69995M4.03353 11.3666H8.03353M6.03353 0.699951V11.3666"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
