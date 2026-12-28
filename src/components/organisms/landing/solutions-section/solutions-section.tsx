import { type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { SolutionsBlock, type SolutionsBlockProps } from '../solutions-block/solutions-block';

type Props = {
  className?: string;
  content: SolutionsBlockProps[];
  children?: ReactNode | ReactNode[];
  title?: string;
  hideImagesOnMobile?: boolean;
  footer?: ReactNode;
};

export const SolutionsSection = ({ className, content, children, title, hideImagesOnMobile, footer }: Props) => (
  <section className={cn('mx-auto max-w-350 rounded-[20px] bg-paper-100 p-25 max-md:px-10 max-md:pt-15 max-md:pb-20 max-xs:px-5 max-xs:py-10', className)}>
    {children ? (
      children
    ) : (
      <h3 className="mb-30 text-center text-5-xl font-semibold text-dark-700 max-md:mb-20 max-md:text-4-xl max-xs:mb-15 max-xs:text-left">
        {title ? (
          title
        ) : (
          <>
            Loio is for your entire <br className="max-xs:hidden" /> agreement process
          </>
        )}
      </h3>
    )}

    {content.map((item, index) => (
      <SolutionsBlock {...item} key={item.id ?? index} hideImagesOnMobile={hideImagesOnMobile} />
    ))}

    {footer}
  </section>
);
