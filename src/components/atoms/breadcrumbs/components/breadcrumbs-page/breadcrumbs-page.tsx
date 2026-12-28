import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const BreadcrumbsPage = (props: ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('text-dark-800 font-normal', className)}
      {...rest}
    />
  );
};
