import type { Props } from "./types";

export const ArrowIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.21863 7.33312H13.3333V8.66645H5.21863L8.79463 12.2425L7.85196 13.1851L2.66663 7.99979L7.85196 2.81445L8.79463 3.75712L5.21863 7.33312Z"
      fill={color}
    />
  </svg>
);
