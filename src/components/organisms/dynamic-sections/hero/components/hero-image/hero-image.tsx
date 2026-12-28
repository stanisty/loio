import { cn } from '@/lib/utils';

import { HeroIllustration } from '../hero-illustration/hero-illustration';

import { type HeroColor } from '../../types';

type Props = {
  color: HeroColor;
  mobileSrc?: string;
  tabletSrc?: string;
  desktopSrc?: string;
  withBackground?: boolean;
};

export const HeroImage = ({ color, mobileSrc, tabletSrc, desktopSrc, withBackground = false }: Props) => {
  return (
    <div
      className={cn('relative aspect-[1200/600] overflow-hidden rounded-2lg max-md:aspect-[754/884] max-xs:aspect-[335/578]', {
        'bg-roles-blue-azure-1': !withBackground && color === 'blue',
        'bg-roles-periwinkle-lavender-1': !withBackground && color === 'periwinkle',
        'bg-roles-emerald-celadon-2': !withBackground && color === 'emerald',
      })}
    >
      <div className={cn('absolute inset-0', { 'px-10 pt-10 max-md:px-6 max-md:pt-6': !withBackground })}>
        <HeroIllustration
          desktopSrc={desktopSrc}
          tabletSrc={tabletSrc}
          mobileSrc={mobileSrc}
          className={cn({ 'border-none shadow-none': withBackground })}
        />
      </div>
    </div>
  );
};
