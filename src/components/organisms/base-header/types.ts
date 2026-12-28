import type { Button } from '@/components/atoms';
import type { ComponentProps, ReactNode } from 'react';


export type BaseHeaderButtonItem = {
  key: string;
  variant: ComponentProps<typeof Button>['variant'];
  children: string | ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  leftIcon?: ReactNode;
  size?: ComponentProps<typeof Button>['size'];
  className?: string;
  rightIcon?: ReactNode;
  loading?: boolean;
};
