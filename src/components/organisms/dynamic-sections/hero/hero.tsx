import { cn } from '@/lib/utils';

import { HeroImage } from './components/hero-image/hero-image';
import { LeftIcon, RightIcon } from './icons';

import { type HeroSection } from '../types';
import type { HeroColor, HeroVariant } from './types';
import type { ReactNode } from 'react';

type Props = HeroSection & {
  variant: HeroVariant;
  color: HeroColor;
  children: ReactNode;
  className?: string;
};

export const Hero = ({
  variant,
  title,
  titleTag: TitleTag = 'h1',
  description,
  color,
  imgWithBackground,
  imgMobileSrc,
  imgTabletSrc,
  imgDesktopSrc,
  children,
  className,
}: Props) => {
  const isLongForm = variant === 'long';
  const isShortForm = variant === 'short';
  const hasForm = variant !== 'none';
  const hasImages = Boolean(imgMobileSrc || imgTabletSrc || imgDesktopSrc);

  return (
    <>
      {hasForm && (
        <>
          <LeftIcon
            className={cn(
              'border-black-50 absolute top-87 left-14 -z-10 -rotate-10 rounded-md border shadow-[0_4px_24px_-6px_rgba(0,0,0,0.03)] max-md:hidden',
              isShortForm && 'top-54 left-40'
            )}
          />
          <RightIcon
            className={cn(
              'border-black-50 absolute -top-8 -right-8 -z-10 rotate-5 rounded-md border shadow-[0_4px_20px_-6px_rgba(0,0,0,0.03)] max-md:hidden',
              isShortForm && 'top-36 right-38 rotate-10'
            )}
          />
        </>
      )}
      <div className={cn('mb-20 max-md:mb-15', className)}>
        <div
          className={cn({
            'max-xs:mb-7 max-xs:gap-8 mb-20 flex items-start gap-20 max-md:mb-10 max-md:flex-col max-md:gap-10':
              isLongForm,
            'max-xs:mb-12 mb-15 flex flex-col items-center': isShortForm,
            'mb-15 max-md:mb-10': !hasForm && hasImages,
          })}
        >
          <div
            className={cn({
              'flex-1 py-5 max-md:py-0': isLongForm,
              'max-xs:mb-8 mb-5 max-md:mb-10': isShortForm,
              'max-xs:mb-8 mb-15 max-md:mb-10': !hasForm && description,
              'mb-6': !hasForm && !description,
            })}
          >
            {title && (
              <TitleTag
                className={cn(
                  'text-dark-700 max-xs:text-2xl max-xs:leading-8 text-center text-[48px] leading-15 font-semibold tracking-[-1.2px] max-md:text-[40px] max-md:leading-13 max-md:font-bold',
                  {
                    'text-left max-md:text-center': isLongForm,
                    'font-bold': hasForm,
                    'max-xs:mb-4 mb-5': description,
                  }
                )}
              >
                {title}
              </TitleTag>
            )}
            {description && (
              <p
                className={cn('font-regular text-dark-400 max-xs:text-base text-center text-xl', {
                  'w-120 text-left max-md:w-auto max-md:text-center': isLongForm,
                })}
              >
                {description}
              </p>
            )}
          </div>
          {children}
        </div>

        {hasImages && (
          <HeroImage
            color={color}
            mobileSrc={imgMobileSrc}
            tabletSrc={imgTabletSrc}
            desktopSrc={imgDesktopSrc}
            withBackground={imgWithBackground}
          />
        )}
      </div>
    </>
  );
};
