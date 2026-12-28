import { cn } from '@/lib/utils';
import { memo, type ComponentProps } from 'react';

type Props = Omit<ComponentProps<'div'>, 'children'> & {
  inverted?: boolean;
  background?: boolean;
};

export const Icon = memo((props: Props) => {
  const { inverted, background, className, ...rest } = props;

  return (
    <div
      {...rest}
      className={cn(
        'flex items-center justify-center',
        background ? 'bg-grass-green-100 size-7 rounded-md' : 'size-6',
        inverted && !background ? 'text-content-inverse' : 'text-dark-800',
        className
      )}
    >
      {background ? (
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="16.2092"
            y="5.71634"
            width="8.9"
            height="14.525"
            rx="4.45"
            transform="rotate(50 16.2092 5.71634)"
            stroke="currentColor"
            strokeWidth="2.35"
          />
          <rect
            x="13.1963"
            y="2.1255"
            width="8.9"
            height="14.525"
            rx="4.45"
            transform="rotate(50 13.1963 2.1255)"
            stroke="currentColor"
            strokeWidth="2.35"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="17.4936"
            y="6.25754"
            width="9.55"
            height="15.55"
            rx="4.775"
            transform="rotate(50 17.4936 6.25754)"
            stroke="currentColor"
            strokeWidth="2.45"
          />
          <rect
            x="14.2797"
            y="2.4273"
            width="9.55"
            height="15.55"
            rx="4.775"
            transform="rotate(50 14.2797 2.4273)"
            stroke="currentColor"
            strokeWidth="2.45"
          />
        </svg>
      )}
    </div>
  );
});
