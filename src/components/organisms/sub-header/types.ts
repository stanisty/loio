import type { ComponentProps, FC } from 'react';

export type SubHeaderIcon = {
  Icon: FC<ComponentProps<'svg'>>;
  variant: 'ghost' | 'secondary';
  onClick: () => void;
  key: string;
  tooltip?: string;
};
