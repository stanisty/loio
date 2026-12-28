'use client';

import type { Props } from './types';

export const ListOrderedIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="10" viewBox="0 0 13 10" fill="none" {...props}>
    <path
      d="M4.7002 0.700012H12.0335M4.7002 4.70001H12.0335M4.7002 8.70001H12.0335M0.700195 0.700012H1.36686V3.36668M0.700195 3.36668H2.03353M2.03353 8.70008H0.700195C0.700195 8.03342 2.03353 7.36675 2.03353 6.70008C2.03353 6.03342 1.36686 5.70008 0.700195 6.03342"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
