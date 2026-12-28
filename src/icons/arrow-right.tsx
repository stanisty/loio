import type { Props } from './types';

export const ArrowRightIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none" {...props}>
    <path
      d="M0.800049 5.46672H10.1334M10.1334 5.46672L5.46672 0.800049M10.1334 5.46672L5.46672 10.1334"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
