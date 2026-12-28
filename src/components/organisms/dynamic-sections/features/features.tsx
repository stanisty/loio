import { cn } from '@/lib/utils';

import { Features, type FeatureBlockProps, SectionWithTabs, type SectionWithTabsTab } from '../../landing';
import { type FeaturesSection } from '../types';

export type FeatureItem = {
  title?: string;
  description?: string;
  image?: { src: string; width: number; height: number };
  variation: 'wide' | 'narrowTextInside' | 'narrowTextOutside';
  hasBottomPadding?: boolean;
  hasRightPadding?: boolean;
};

export type ComplexFeature = {
  title: string;
  tabs: SectionWithTabsTab[];
};

const WIDE_SIZES = '(max-width: 479px) 114vw, (max-width: 799px) 110vw, (max-width: 1023px) 55vw, 60vw';
const NARROW_SIZES = '(max-width: 479px) 114vw, (max-width: 799px) 110vw, (max-width: 1023px) 32vw, 34vw';

const toFeatureBlock = ({
  title,
  description,
  image,
  variation,
  hasBottomPadding,
  hasRightPadding,
}: FeatureItem): FeatureBlockProps => ({
  title,
  description,
  imageProps: {
    src: image?.src ?? '',
    sizes: variation === 'wide' ? WIDE_SIZES : NARROW_SIZES,
  },
  hasTextOutside: variation === 'narrowTextOutside',
  hasBottomPadding,
  hasRightPadding,
  wrapperStyle: image ? { aspectRatio: `${image.width} / ${image.height}` } : {},
});

type Props = FeaturesSection & {
  className?: string;
  complexFeatureClassName?: string;
};

export const SectionFeatures = ({ rows, complexFeature, className, complexFeatureClassName }: Props) => (
  <div className="flex flex-col gap-10">
    <Features
      rows={rows.map(({ items }) => ({
        items: items.map(toFeatureBlock),
        cols: items[0]?.variation === 'wide' ? 2 : 3,
      }))}
      className={className}
      containerClassName={cn({ 'gap-10 max-md:gap-8': rows[0]?.items[0]?.variation === 'wide' })}
    />
    {complexFeature && <SectionWithTabs title={complexFeature.title} tabs={complexFeature.tabs} imageAlt="" className={complexFeatureClassName} />}
  </div>
);
