'use client';

import Image, { getImageProps } from 'next/image';

import { cn } from '@/lib/utils';

type Props = {
  mobileSrc?: string;
  tabletSrc?: string;
  desktopSrc?: string;
  className?: string;
};

export const HeroIllustration = ({ desktopSrc, tabletSrc, mobileSrc, className }: Props) => {
  const { props: tablet } = getImageProps({
    width: 0,
    height: 0,
    src: tabletSrc ?? '',
    alt: 'Illustration',
    sizes: '(max-width: 1023px) 72vw',
  });

  const { props: mobile } = getImageProps({
    width: 0,
    height: 0,
    src: mobileSrc ?? '',
    alt: 'Illustration',
    sizes: '(max-width: 479px) 76vw',
  });

  return (
    <picture
      className={cn(
        'relative block h-full w-full rounded-md border border-b-0 border-[rgba(0,0,0,0.04)] shadow-[0px_7.467px_26.133px_0px_rgba(0,0,0,0.04)]',
        className
      )}
    >
      <source srcSet={mobile.srcSet} media="(max-width: 479px)" sizes="76vw" />
      <source srcSet={tablet.srcSet} media="(max-width: 1023px)" sizes="72vw" />
      <Image
        loading="eager"
        fill
        alt="Illustration"
        src={desktopSrc ?? ''}
        quality={90}
        sizes="91vw"
        className="rounded-t-md"
      />
    </picture>
  );
};
