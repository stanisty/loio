import type { Props } from './types';

export const FileUploadFilledIcon = ({ color = 'currentColor', ...props }: Props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M10.6667 1.33337L14 4.66671V14.0054C13.9998 14.1808 13.93 14.349 13.8059 14.473C13.6817 14.5971 13.5135 14.6667 13.338 14.6667H2.662C2.48692 14.6655 2.31934 14.5954 2.19548 14.4717C2.07161 14.348 2.0014 14.1805 2 14.0054V1.99471C2 1.62937 2.29667 1.33337 2.662 1.33337H10.6667ZM8.66667 8.00004H10.6667L8 5.33337L5.33333 8.00004H7.33333V10.6667H8.66667V8.00004Z"
      fill={color}
    />
  </svg>
);
