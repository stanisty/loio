import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode | ReactNode[];
  color?: 'grey' | 'blue' | 'red';
  size?: 'sm' | 'xs';
  className?: string;
  onClick?: () => void;
};

export const Link = ({ children, color = 'grey', size = 'sm', className, onClick }: Props) => {
  return (
    <a
      className={cn(
        'text-dark-400 hover:text-dark-600 active:text-dark-500 cursor-pointer text-sm font-medium transition-colors',
        {
          'text-celtic-blue-100 hover:text-byzantine active:text-celtic-blue-200': color === 'blue',
          'text-system-error hover:text-system-error-600 active:text-expired-text': color === 'red',
          'text-xs': size === 'xs',
        },
        className
      )}
      onClick={onClick}
    >
      {children}
    </a>
  );
};
