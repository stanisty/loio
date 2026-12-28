import { BaseMoreIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const BreadcrumbsEllipsis = (props: ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn('flex size-9 items-center justify-center', className)}
      {...rest}
    >
      <BaseMoreIcon color="currentColor" className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
};
