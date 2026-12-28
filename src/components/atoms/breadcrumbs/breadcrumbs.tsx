import type { ComponentProps } from 'react';

export const Breadcrumbs = (props: ComponentProps<'nav'>) => {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
};
