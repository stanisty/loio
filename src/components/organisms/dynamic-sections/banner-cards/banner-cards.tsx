import { cn } from '@/lib/utils';

import { BannerCard, type BannerCardColor } from './components/banner-card/banner-card';
import { SmallBannerCard, type SmallBannerCardIcon } from './components/small-banner-card/small-banner-card';
import { type BannerCardsSection } from '../types';

export type BannerCardItem = {
  title: string;
  description: string;
  color?: BannerCardColor;
  href: string;
};

export type SmallBannerCardItem = {
  title: string;
  description: string;
  icon: SmallBannerCardIcon;
  href: string;
};

type Props = BannerCardsSection & {
  className?: string;
};

export const BannerCards = ({ bigCards, mediumCards, smallCards, className }: Props) => (
  <section className={cn('max-xs:gap-6 flex flex-col items-center gap-10', className)}>
    {!!bigCards.length && (
      <div className="max-xs:gap-5 flex flex-wrap gap-9 max-md:gap-6">
        {bigCards.map((card, index) => (
          <BannerCard key={index} size="big" {...card} />
        ))}
      </div>
    )}
    {!!mediumCards.length && (
      <div className="flex flex-wrap gap-8 max-md:inline-grid max-md:grid-cols-2 max-md:gap-6 max-xs:flex">
        {mediumCards.map((card, index) => (
          <BannerCard key={index} size="medium" {...card} />
        ))}
      </div>
    )}
    {!!smallCards?.length && (
      <div className="max-xs:grid-cols-1 grid w-full grid-cols-4 gap-6 max-md:grid-cols-2 max-md:gap-4">
        {smallCards.map((card, index) => (
          <SmallBannerCard key={index} {...card} />
        ))}
      </div>
    )}
  </section>
);
