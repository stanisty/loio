'use client';

import { type ElementType } from 'react';

import Image from 'next/image';

import { cn } from '@/lib/utils';

import { PaperButton } from '../paper-button/paper-button';

import { type Colors } from '@/types';

export type SolutionsBlockIds = 'edit-pdf' | 'sign' | 'sign-request' | 'ai';

export type SolutionsBlockProps = {
  id?: SolutionsBlockIds;
  Icon: ElementType;
  title?: string;
  description?: string;
  imgSrc?: string;
  bgColor: Extract<Colors, 'periwinkle' | 'lilac' | 'blue'>;
  linkHref?: string;
  buttonTitle?: string;
  className?: string;
  imgClassName?: string;
};

type Props = SolutionsBlockProps & {
  hideImagesOnMobile?: boolean;
};

export const SolutionsBlock = ({
  Icon,
  title,
  description,
  imgSrc,
  bgColor,
  linkHref,
  buttonTitle,
  className,
  imgClassName,
  hideImagesOnMobile,
}: Props) => {
  return (
    <div
      className={cn(
        'mb-40 flex items-center gap-30 odd:flex-row-reverse max-md:mb-25 max-md:items-start max-md:gap-15 max-sm:mb-20 max-sm:h-auto max-sm:flex-col max-sm:gap-8 max-sm:odd:flex-col max-sm:last-of-type:mb-25',
        className
      )}
    >
      <div className="max-w-1/3 flex-1 max-md:max-w-[38.2%] max-sm:max-w-none">
        <Icon className="mb-8 size-7 text-dark-700 max-md:size-6 max-sm:mb-4" />
        <div
          className={cn({
            'mb-15 max-md:mb-12 max-sm:mb-6': linkHref,
          })}
        >
          {title && <h4 className="mb-3 text-3xl font-semibold text-dark-700 max-md:mb-2 max-md:text-2xl">{title}</h4>}
          {description && <p className="text-base font-regular text-dark-400 max-md:text-sm">{description}</p>}
        </div>
        {linkHref && <PaperButton href={linkHref}>{buttonTitle}</PaperButton>}
      </div>
      {imgSrc && (
        <div
          className={cn('relative aspect-[680/520] flex-1 rounded-2lg max-md:aspect-[406/340] max-sm:min-h-72 max-sm:w-full', {
            'bg-roles-periwinkle-periwinkle-1': bgColor === 'periwinkle',
            'bg-roles-lilac-lilac-1': bgColor === 'lilac',
            'bg-roles-blue-blue-1': bgColor === 'blue',
            'max-xs:hidden': hideImagesOnMobile,
          }, imgClassName)}
        >
          <div className="absolute inset-0">
            <Image
              fill
              src={imgSrc}
              alt="Solution"
              className="px-20 pt-10 max-md:px-10 max-sm:p-6 max-sm:pb-0"
              sizes="(max-width: 479px) 76vw, (max-width: 1023px) 73vw, 26vw"
            />
          </div>
        </div>
      )}
    </div>
  );
};
