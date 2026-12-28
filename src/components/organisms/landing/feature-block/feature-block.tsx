'use client';

import { type ComponentProps, type CSSProperties } from 'react';

import Image from 'next/image';

import { cn } from '@/lib/utils';

export type FeatureBlockProps = {
  title?: string;
  description?: string;
  imageProps?: Omit<ComponentProps<typeof Image>, 'alt' | 'fill'>;
  hasTopPadding?: boolean;
  hasRightPadding?: boolean;
  hasBottomPadding?: boolean;
  hasLeftPadding?: boolean;
  wrapperClassName?: string;
  hasTextOutside?: boolean;
  wrapperStyle?: CSSProperties;
  className?: string;
};

type Props = FeatureBlockProps & {
  className?: string;
  outsideWrapperClassName?: string;
};

export const FeatureBlock = ({
  title,
  description,
  hasTopPadding = true,
  hasRightPadding = true,
  hasBottomPadding = true,
  hasLeftPadding = true,
  imageProps,
  wrapperClassName,
  className,
  hasTextOutside,
  outsideWrapperClassName,
  wrapperStyle,
}: Props) => {
  const textBlock = (
    <div
      className={cn({
        'pr-10 max-md:pr-6': hasTextOutside || !hasRightPadding,
        'pl-10 max-md:pl-6': !hasLeftPadding && !hasTextOutside,
      })}
    >
      {title && <h5 className={cn('text-dark-700 text-2xl font-semibold max-md:text-xl')}>{title}</h5>}
      {description && (
        <p
          className={cn(
            'font-regular text-dark-400 mt-1 text-base whitespace-pre-line max-md:text-sm max-md:whitespace-normal',
            {
              'mt-2 max-md:mt-1': hasTextOutside,
            }
          )}
        >
          {description}
        </p>
      )}
    </div>
  );

  return (
    <div className={outsideWrapperClassName}>
      <div
        className={cn(
          'rounded-2lg bg-paper-100 flex flex-col justify-between gap-10',
          {
            'pt-10 max-md:pt-6': hasTopPadding,
            'pr-10 max-md:pr-6': hasRightPadding,
            'pb-10 max-md:pb-6': hasBottomPadding,
            'pl-10 max-md:pl-6': hasLeftPadding,
            'mb-5': hasTextOutside,
          },
          className
        )}
      >
        {!hasTextOutside && textBlock}

        {imageProps && (
          <div className={cn('relative', wrapperClassName)} style={wrapperStyle}>
            <Image alt="Feature Illustration" fill {...imageProps} />
          </div>
        )}
      </div>
      {hasTextOutside && textBlock}
    </div>
  );
};
