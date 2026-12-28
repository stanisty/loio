'use client';

import { type ReactNode } from 'react';

import Image from 'next/image';

import { useStepSlider } from '../../hooks/use-step-slider';
import { StepDetails } from '../step/step-details';

import { EditorButton } from '@/components/atoms/editor-button';
import { cn } from '@/lib/utils';

type Props = {
  title: string;
  description: ReactNode;
  images: { src: string }[];
  className?: string;
};

export const StepSlider = ({ title, description, images, className }: Props) => {
  const { activeIndex, setActiveIndex, dragOffset, isFirst, isLast, goToPrev, goToNext, pointerHandlers } =
    useStepSlider(images.length);

  return (
    <div className={cn('flex w-full flex-col items-center gap-12', className)}>
      <div className="relative w-full">
        <div className="touch-pan-y overflow-hidden rounded-2lg select-none" {...pointerHandlers}>
          <div
            className={cn(
              'flex gap-[var(--slide-gap)] [--slide-gap:2rem] max-xs:[--slide-gap:0.75rem]',
              dragOffset === 0 && 'transition-transform duration-(--duration-slow) ease-in-out'
            )}
            style={{ transform: `translateX(calc(-${activeIndex} * (100% + var(--slide-gap)) + ${dragOffset}px))` }}
          >
            {images.map((image, index) => (
              <div
                key={index}
                className="relative h-[591px] w-full shrink-0 overflow-hidden rounded-2lg border border-black-80 max-md:aspect-[1920/945] max-md:h-auto max-xs:rounded-md"
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  draggable={false}
                  unoptimized={image.src.endsWith('.gif')}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {!isFirst && (
          <EditorButton
            direction="back"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="absolute top-1/2 -left-20 -translate-y-1/2 max-md:hidden"
          />
        )}
        {!isLast && (
          <EditorButton
            direction="forward"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute top-1/2 -right-20 -translate-y-1/2 max-md:hidden"
          />
        )}

        <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 max-xs:-bottom-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'h-1 rounded-full transition-[width,background-color] duration-(--duration-normal) ease-standard',
                index === activeIndex ? 'w-15 bg-black-250' : 'w-8 bg-black-100'
              )}
            />
          ))}
        </div>
      </div>

      <StepDetails title={title} description={description} layout="stacked" />
    </div>
  );
};
