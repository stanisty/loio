import { type ReactNode } from 'react';

import { Step, StepSlider, SideBySideStepSlider, type StepImagePosition } from './components';

import { type HowItWorksSection } from '../types';

import { cn } from '@/lib/utils';

export type HowItWorksStep = {
  title: string;
  description: ReactNode;
  image: { src: string; width: number; height: number };
  imagePosition?: StepImagePosition;
  images?: { src: string }[];
  gifBackgroundColor?: string;
};

type Props = HowItWorksSection & {
  className?: string;
};

export const HowItWorks = ({ title, description, layout, steps, className }: Props) => (
  <section className={cn('max-xs:gap-12 mx-auto flex max-w-300 flex-col items-center gap-20 max-md:gap-15', className)}>
    <div className="flex w-full flex-col items-start gap-3 text-center max-md:text-left">
      <p className="text-4-xl text-dark-700 max-xs:text-3xl w-full font-semibold">{title}</p>
      <p className="font-regular text-dark-400 w-full text-base">{description}</p>
    </div>
    <div className={cn('flex w-full flex-col items-start max-md:gap-15', layout === 'stacked' ? 'gap-25' : 'gap-20')}>
      {steps.map(
        (
          { title: stepTitle, description: stepDescription, image, imagePosition, images, gifBackgroundColor },
          index
        ) =>
          images?.length ? (
            layout === 'stacked' ? (
              <StepSlider key={index} title={stepTitle} description={stepDescription} images={[image, ...images]} />
            ) : (
              <SideBySideStepSlider
                key={index}
                title={stepTitle}
                description={stepDescription}
                image={image}
                images={images}
                imagePosition={imagePosition}
              />
            )
          ) : (
            <Step
              key={index}
              title={stepTitle}
              description={stepDescription}
              image={image}
              imagePosition={imagePosition}
              layout={layout}
              gifBackgroundColor={gifBackgroundColor}
            />
          )
      )}
    </div>
  </section>
);
