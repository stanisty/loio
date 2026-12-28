import type { Props } from './types';

export const OtherMenuIcon = ({ color = '#0A0A0A', ...props }: Props) => {
  return (
    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#clip0_545_1365)">
        <path
          d="M2.26855 2.66663H14.2686V3.99996H2.26855V2.66663ZM2.26855 7.33329H14.2686V8.66663H2.26855V7.33329ZM2.26855 12H14.2686V13.3333H2.26855V12Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_545_1365">
          <rect width="16" height="16" fill="white" transform="translate(0.268555)" />
        </clipPath>
      </defs>
    </svg>
  );
};
