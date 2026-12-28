import type { Props } from './types';

export const ChevronsUpDownIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="13" viewBox="0 0 9 13" fill="none" {...props}>
    <path
      d="M0.700195 8.03353L4.03353 11.3669L7.36686 8.03353M0.700195 4.03353L4.03353 0.700195L7.36686 4.03353"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
