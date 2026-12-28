import { type ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type StepLayout = 'side-by-side' | 'stacked';

type Props = {
  title: string;
  description: ReactNode;
  layout: StepLayout;
};

export const StepDetails = ({ title, description, layout }: Props) => {
  const isStacked = layout === 'stacked';

  return (
    <div
      className={cn(
        'flex flex-col',
        isStacked
          ? 'w-full items-center justify-center'
          : 'w-100 shrink-0 self-stretch py-10 max-md:w-full max-md:shrink max-md:self-auto max-md:py-0'
      )}
    >
      <div className={cn('flex w-full flex-col items-start gap-3 max-xs:gap-2', isStacked && 'max-w-180')}>
        <p className={cn('w-full font-semibold text-dark-700', isStacked ? 'text-2xl' : 'text-3xl max-xs:text-2xl')}>
          {title}
        </p>
        <div className="flex w-full flex-col items-start gap-3 text-base font-regular text-dark-600 max-xs:gap-2">
          {description}
        </div>
      </div>
    </div>
  );
};
