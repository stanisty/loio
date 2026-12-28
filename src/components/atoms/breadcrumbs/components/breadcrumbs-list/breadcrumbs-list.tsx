import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export const BreadcrumbsList = (props: ComponentProps<'ol'>) => {
  const { className, ...rest } = props;

  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'text-dark-400 flex flex-wrap font-normal items-center break-words text-sm gap-1 max-xs:text-xs max-xs:gap-1.5',
        className
      )}
      {...rest}
    />
  );
};
