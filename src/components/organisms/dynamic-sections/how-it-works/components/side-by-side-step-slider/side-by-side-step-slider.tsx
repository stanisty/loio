'use client';

import { type ReactNode } from 'react';

import Image from 'next/image';

import { useStepSlider } from '../../hooks/use-step-slider';
import { type StepImagePosition } from '../step/step';
import { StepDetails } from '../step/step-details';

import { EditorButton } from '@/components/atoms/editor-button';
import { cn } from '@/lib/utils';

type Props = {
  title: string;
  description: ReactNode;
  image: { src: string; width: number; height: number };
  images: { src: string }[];
  imagePosition?: StepImagePosition;
  className?: string;
};

export const SideBySideStepSlider = ({
  title,
  description,
  image,
  images,
  imagePosition = 'right',
  className,
}: Props) => {
  const slides = [image, ...images];
  const { activeIndex, setActiveIndex, dragOffset, isFirst, isLast, goToPrev, goToNext, pointerHandlers } =
    useStepSlider(slides.length);

  return (
    <div
      className={cn(
        'max-xs:gap-5 flex w-full items-start justify-between max-md:flex-col max-md:justify-start max-md:gap-8',
        imagePosition === 'left' && 'flex-row-reverse',
        className
      )}
    >
      <StepDetails title={title} description={description} layout="side-by-side" />

      <div className="max-xs:order-first relative w-170 shrink-0 max-md:w-full">
        <div className="rounded-2lg max-xs:rounded-md touch-pan-y overflow-hidden select-none" {...pointerHandlers}>
          <div
            className={cn(
              'max-xs:[--slide-gap:0.75rem] flex gap-[var(--slide-gap)] [--slide-gap:2rem]',
              dragOffset === 0 && 'transition-transform duration-(--duration-slow) ease-in-out'
            )}
            style={{ transform: `translateX(calc(-${activeIndex} * (100% + var(--slide-gap)) + ${dragOffset}px))` }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="rounded-2lg border-black-30 max-xs:rounded-md relative w-full shrink-0 overflow-hidden border"
                style={{ aspectRatio: `${image.width} / ${image.height}` }}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  draggable={false}
                  unoptimized={slide.src.endsWith('.gif')}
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
            className="absolute top-1/2 left-4 -translate-y-1/2 p-1 max-md:hidden"
          />
        )}
        {!isLast && (
          <EditorButton
            direction="forward"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute top-1/2 right-4 -translate-y-1/2 p-1 max-md:hidden"
          />
        )}

        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'h-1 rounded-full transition-[width,background-color] duration-(--duration-normal) ease-standard',
                index === activeIndex ? 'bg-black-250 w-15' : 'bg-black-100 w-8'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
