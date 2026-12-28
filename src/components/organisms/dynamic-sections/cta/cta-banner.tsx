'use client';

import { Button } from '@/components/atoms';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Props = {
  title: string;
  buttonText: string;
  onClick: () => void;
  className?: string;
};

export const CtaBanner = ({ title, buttonText, onClick, className }: Props) => (
  <section className={cn('relative pt-5', className)}>
    <Image
      src={'/next-assets/use-cases/loio-icon.png'}
      width={68}
      height={68}
      alt="Loio icon"
      className="absolute -top-4 left-7.5 rotate-20 max-md:-top-7.5 max-sm:-top-5 max-sm:left-5.5 max-sm:h-14 max-sm:w-14"
    />
    <div className="bg-grass-green-100 rounded-2lg py-15 max-md:py-10 max-sm:pt-7 max-sm:pb-5">
      <div className="flex items-center gap-10 px-10 max-sm:flex-col max-sm:gap-7 max-sm:px-6">
        {title && <p className="text-dark-700 flex-1 text-3xl font-semibold max-sm:text-2xl">{title}</p>}
        {buttonText && (
          <Button
            variant="dark"
            className="h-auto w-80 px-10 py-4 text-lg font-semibold whitespace-normal max-sm:w-full max-sm:px-8 max-sm:py-3 max-sm:text-base"
            size="lg"
            onClick={onClick}
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  </section>
);
