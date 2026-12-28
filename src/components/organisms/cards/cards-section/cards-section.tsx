import { memo, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { Container, Tabs } from '../../../atoms';
import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';

type Props<T> = {
  mode: 'grid' | 'list';
  data: T[];
  renderItem: (item: T, index: number, array: T[]) => ReactNode;
  subTitle?: ReactNode | string;
  subTitleClassName?: string;

  tab?: string;
  setTab?: Dispatch<SetStateAction<string>>;

  listClassName?: string;
  wrapperClassName?: string;

  type?: 'document' | 'envelope' | 'template' | 'guide';

  rightNode?: ReactNode;
  containerClassName?: string;
};

const variants = cva('mt-4', {
  variants: {
    type: {
      document: [
        'grid',
        '[grid-template-columns:repeat(10,minmax(12.5rem,1fr))]',
        'max-6xl:[grid-template-columns:repeat(9,minmax(12.5rem,1fr))]',
        'max-5xl:[grid-template-columns:repeat(8,minmax(12.5rem,1fr))]',
        'max-4xl:[grid-template-columns:repeat(7,minmax(12.5rem,1fr))]',
        'max-3xl:[grid-template-columns:repeat(6,minmax(12.5rem,1fr))]',
        'max-2xl:[grid-template-columns:repeat(5,minmax(12.5rem,1fr))]',
        'max-xl:[grid-template-columns:repeat(4,minmax(12.5rem,1fr))]',
        'max-lg:[grid-template-columns:repeat(3,minmax(12.5rem,1fr))]',
      ],
      envelope: [
        'grid',
        '[grid-template-columns:repeat(6,minmax(21.625rem,1fr))]',
        'max-6xl:[grid-template-columns:repeat(5,minmax(21.625rem,1fr))]',
        'max-5xl:[grid-template-columns:repeat(5,minmax(21.625rem,1fr))]',
        'max-4xl:[grid-template-columns:repeat(4,minmax(21.625rem,1fr))]',
        'max-3xl:[grid-template-columns:repeat(4,minmax(20.03125rem,1fr))]',
        'max-2xl:[grid-template-columns:repeat(3,minmax(21.625rem,1fr))]',
        'max-xl:[grid-template-columns:repeat(3,minmax(19.5rem,1fr))]',
        'max-lg:[grid-template-columns:repeat(2,minmax(21.625rem,1fr))]',
        'max-md:[grid-template-columns:repeat(2,minmax(21.625rem,1fr))]',
        'max-sm:[grid-template-columns:repeat(1,1fr)]',
      ],
      template: [
        // match document grid for big screens
        'grid',
        '[grid-template-columns:repeat(10,minmax(12.5rem,1fr))]',
        'max-6xl:[grid-template-columns:repeat(9,minmax(12.5rem,1fr))]',
        'max-5xl:[grid-template-columns:repeat(8,minmax(12.5rem,1fr))]',
        'max-4xl:[grid-template-columns:repeat(7,minmax(12.5rem,1fr))]',
        'max-3xl:[grid-template-columns:repeat(6,minmax(12.5rem,1fr))]',
        'max-2xl:[grid-template-columns:repeat(5,minmax(12.5rem,1fr))]',
        'max-xl:[grid-template-columns:repeat(4,minmax(12.5rem,1fr))]',
        // left scroll for smaller screens
        'max-lg:[grid-template-columns:unset]',
        'max-lg:grid-flow-col',
        'max-lg:auto-cols-[1fr]',
      ],
      guide: [
        'grid',
        'grid-cols-4 grid-rows-1',
        'max-xl:grid-cols-2 max-lg:grid-rows-2',
        'max-sm:grid-cols-1 max-sm:grid-rows-4',
      ],
    },
    mode: {
      grid: 'grid',
      list: 'flex flex-col',
    },
  },
  compoundVariants: [
    { type: 'document', mode: 'grid', className: 'gap-8.5' },
    { type: 'envelope', mode: 'grid', className: 'gap-8.5' },
    { type: 'envelope', mode: 'list', className: 'gap-2' },
    { type: 'template', mode: 'grid', className: 'gap-8.5' },
    { type: 'guide', mode: 'grid', className: 'gap-8.5' },
  ],
  defaultVariants: {
    type: 'document',
    mode: 'grid',
  },
});

export const CardsSection = memo(<T,>(props: Props<T>) => {
  const {
    mode,
    data,
    renderItem,
    tab,
    setTab,
    listClassName,
    wrapperClassName,
    subTitle,
    type = 'document',
    rightNode,
    subTitleClassName,
    containerClassName,
  } = props;

  return (
    <Tabs value={tab} onValueChange={setTab} className={wrapperClassName}>
      <Container className={containerClassName}>
        <div className="flex items-center justify-between">
          {subTitle && <h3 className={cn('text-dark-300 text-sm font-medium', subTitleClassName)}>{subTitle}</h3>}

          {rightNode}
        </div>

        <ul className={cn(variants({ mode, type }), listClassName)}>{data.map(renderItem)}</ul>
      </Container>
    </Tabs>
  );
}) as <T>(props: Props<T>) => JSX.Element;
