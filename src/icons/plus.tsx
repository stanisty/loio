import type { Props } from './types';

export const PlusIcon = ({ color = '#222222', ...props }: Props) => {
  return (
    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#clip0_657_14768)">
        <path d="M11.5 11V5H13.5V11H19.5V13H13.5V19H11.5V13H5.5V11H11.5Z" fill={color} />
      </g>
      <defs>
        <clipPath id="clip0_657_14768">
          <rect width="24" height="24" fill="white" transform="translate(0.5)" />
        </clipPath>
      </defs>
    </svg>
  );
};
