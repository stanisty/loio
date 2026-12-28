import type { Props } from './types';

export const GalleryVerticalEndIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M2.91667 2.1H11.0833M2.91667 4.93333H11.0833C11.7277 4.93333 12.25 5.45567 12.25 6.1V10.7667C12.25 11.411 11.7277 11.9333 11.0833 11.9333H2.91667C2.27233 11.9333 1.75 11.411 1.75 10.7667V6.1C1.75 5.45567 2.27233 4.93333 2.91667 4.93333Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
