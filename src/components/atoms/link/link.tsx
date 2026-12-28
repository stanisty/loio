import { cn } from '@/lib/utils';
import type { ComponentProps, ReactNode } from 'react';

type Props = Omit<ComponentProps<'a'>, 'color'> & {
  children: ReactNode | ReactNode[];
  color?: 'grey' | 'blue' | 'red';
  size?: 'sm' | 'xs';
  className?: string;
  onClick?: () => void;
};

export const Link = ({
  children,
  color = 'grey',
  size = 'sm',
  className,
  onClick,
  href = '#',
  ...rest
}: Props) => {
  return (
    <a
      href={href}
      className={cn(
        'text-content-secondary hover:text-dark-600 active:text-dark-500 cursor-pointer text-sm font-medium transition-colors duration-(--duration-normal) ease-standard',
        'outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-1 focus-visible:ring-offset-focus-ring-offset rounded-xs-2',
        {
          'text-content-link hover:text-content-link-hover active:text-content-link-pressed': color === 'blue',
          'text-status-error hover:text-status-error-strong active:text-expired-text': color === 'red',
          'text-xs': size === 'xs',
        },
        className
      )}
      onClick={onClick}
      {...rest}
    >
      {children}
    </a>
  );
};
