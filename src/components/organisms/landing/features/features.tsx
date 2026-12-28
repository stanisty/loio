import { cn } from '@/lib/utils';

import { FeatureBlock, type FeatureBlockProps } from '../feature-block/feature-block';

type RowConfig = {
  items: FeatureBlockProps[];
  cols: 2 | 3;
  className?: string;
};

type Props = {
  rows: RowConfig[];
  className?: string;
  containerClassName?: string;
};

export const Features = ({ rows, className, containerClassName }: Props) => (
  <section className={cn('mb-20 max-md:mb-15 max-sm:mb-12', className)}>
    <div className={cn('grid gap-8', containerClassName)}>
      {rows.map(({ items, cols, className }, rowsIndex) => (
        <div
          key={rowsIndex}
          className={cn('grid gap-9 max-md:gap-8 max-sm:grid-cols-1', { 'grid-cols-2': cols === 2, 'grid-cols-3': cols === 3 }, className)}
        >
          {items.map(({ className, ...rest }, itemsIndex) => (
            <FeatureBlock {...rest} key={itemsIndex} className={className} outsideWrapperClassName={rest.hasTextOutside ? undefined : 'flex max-md:grid'} />
          ))}
        </div>
      ))}
    </div>
  </section>
);
