import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const BreadcrumbsItem = (props: ComponentProps<'li'>) => {
  const { className, ...rest } = props;

  return <li data-slot="breadcrumb-item" className={cn('inline-flex items-center gap-1.5', className)} {...rest} />;
};
