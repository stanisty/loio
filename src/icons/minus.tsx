import type { Props } from './types';

export const MinusIcon = ({ color = 'currentColor', ...props }: Props) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="2" viewBox="0 0 16 2" fill="none" {...props}>
      <path d="M1 1H15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
