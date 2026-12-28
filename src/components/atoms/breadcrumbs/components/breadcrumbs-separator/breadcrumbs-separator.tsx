import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const BreadcrumbsSeparator = (props: ComponentProps<'li'>) => {
  const { className, children, ...rest } = props;

  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('[&>svg]:size-4', className)}
      {...rest}
    >
      {children ?? <ChevronMIcon color='currentColor' className='-rotate-90 fill-dark-400' />}
    </li>
  );
};
