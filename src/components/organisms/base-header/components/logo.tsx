import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import type { LogoWrapper } from '@/types';

type Props = {
  logoWrapper?: LogoWrapper;
  logo?: ReactNode;
};

export const Logo = (props: Props) => {
  if (!props.logo) {
    return;
  }

  if (props.logoWrapper) {
    const { Component, className, ...rest } = props.logoWrapper;

    return (
      <Component {...rest} className={cn('cursor-pointer outline-none', className)}>
        {props.logo}
      </Component>
    );
  }

  return props.logo;
};
