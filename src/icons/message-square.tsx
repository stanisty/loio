'use client';

import type { Props } from './types';

export const MessageSquareIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none" {...props}>
    <path
      d="M12.7002 8.69995C12.7002 9.05357 12.5597 9.39271 12.3097 9.64276C12.0596 9.89281 11.7205 10.0333 11.3669 10.0333H3.36686L0.700195 12.7V2.03328C0.700195 1.67966 0.840671 1.34052 1.09072 1.09048C1.34077 0.840427 1.67991 0.699951 2.03353 0.699951H11.3669C11.7205 0.699951 12.0596 0.840427 12.3097 1.09048C12.5597 1.34052 12.7002 1.67966 12.7002 2.03328V8.69995Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
