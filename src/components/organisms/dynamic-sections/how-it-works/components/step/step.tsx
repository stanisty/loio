'use client';

import { type ReactNode } from 'react';

import Image from 'next/image';

import { StepDetails, type StepLayout } from './step-details';

import { cn } from '@/lib/utils';

export type { StepLayout };

export type StepImagePosition = 'left' | 'right';

type Props = {
  title: string;
  description: ReactNode;
  image: { src: string; width: number; height: number };
  imagePosition?: StepImagePosition;
  layout: StepLayout;
  gifBackgroundColor?: string;
  className?: string;
};

export const Step = ({
  title,
  description,
  image,
  imagePosition = 'right',
  layout,
  gifBackgroundColor,
  className,
}: Props) => {
  const isStacked = layout === 'stacked';
  const isAnimated = image.src.endsWith('.gif');
  const hasGifBackground = isAnimated && !!gifBackgroundColor;

  return (
    <div
      className={cn(
        'flex w-full',
        isStacked
          ? 'max-xs:gap-6 flex-col items-center gap-12 max-md:gap-7'
          : 'max-xs:gap-5 items-start justify-between max-md:flex-col max-md:justify-start max-md:gap-8',
        !isStacked && imagePosition === 'left' && 'flex-row-reverse',
        className
      )}
    >
      <StepDetails title={title} description={description} layout={layout} />

      {isStacked ? (
        <div className="rounded-2lg bg-paper-100 max-xs:rounded-md max-xs:px-3 max-xs:pt-3 order-first w-full overflow-hidden px-10 pt-10 max-md:px-6 max-md:pt-6">
          <div className="border-black-50 max-xs:rounded-t-xs-2 relative h-[551px] w-full overflow-hidden rounded-t-md border max-md:aspect-[1920/945] max-md:h-auto">
            <Image src={image.src} alt="" fill unoptimized={isAnimated} className="object-cover" />
          </div>
        </div>
      ) : hasGifBackground ? (
        <div
          className="rounded-2lg max-xs:order-first max-xs:rounded-md w-170 shrink-0 overflow-hidden px-5 pt-5 max-md:w-full"
          style={{ backgroundColor: gifBackgroundColor }}
        >
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt=""
            unoptimized
            className="max-xs:rounded-t-xs-2 h-auto w-full rounded-t-md object-cover"
          />
        </div>
      ) : (
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          unoptimized={isAnimated}
          className="rounded-2lg max-xs:order-first max-xs:rounded-md w-170 shrink-0 object-cover max-md:h-auto max-md:w-full"
        />
      )}
    </div>
  );
};
