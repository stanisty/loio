import { TriangleAlertIcon } from '@/icons';
import Image from 'next/image';
import Dropzone, { type DropzoneOptions } from 'react-dropzone';

import { UploadArea, CtaButton } from '../../landing';

import { cn } from '@/lib/utils';
import type { CtaUploadSectionContent } from './types';
import type { ElementType, ReactNode } from 'react';
import type { LandingColor } from '@/types';

type Props = {
  theme: LandingColor;
  className?: string;
  isLarge?: boolean;
  Icon: ElementType;
  iconClassName?: string;
  mode?: 'upload' | 'signup';
  onClick: (open?: () => void) => () => void;
  onDrop: DropzoneOptions['onDrop'];
  uploadSectionContent: CtaUploadSectionContent;
  errorMessage: string;
  documentUploadParams: { accept: DropzoneOptions['accept']; maxSize: DropzoneOptions['maxSize'] };
  secondaryCta?: ReactNode;
};

export const Cta = ({
  theme,
  className,
  isLarge,
  Icon,
  iconClassName,
  mode = 'upload',
  onClick,
  onDrop,
  uploadSectionContent,
  errorMessage,
  documentUploadParams,
  secondaryCta,
}: Props) => {
  return (
    <Dropzone
      onDrop={onDrop}
      accept={documentUploadParams.accept}
      maxSize={documentUploadParams.maxSize}
      disabled={uploadSectionContent.disabled || mode !== 'upload'}
      noClick
    >
      {({ getRootProps, getInputProps, isDragActive, open }) => (
        <section
          {...getRootProps()}
          className={cn(
            'rounded-2lg max-xs:px-6 max-xs:py-10 relative overflow-hidden py-15 text-center max-md:py-11',
            {
              'bg-roles-blue-azure-1': theme === 'blue',
              'bg-roles-periwinkle-lavender-1': theme === 'periwinkle',
              'bg-roles-lilac-magnolia-1': theme === 'lilac',
              'bg-roles-emerald-celadon-2': theme === 'emerald',
              'py-20': isLarge,
              'pb-6': errorMessage,
              'pb-11': errorMessage && isLarge,
              'dashed-upload-container rounded-md bg-transparent py-[53px]': isDragActive,
              'py-[73px]': isDragActive && isLarge,
            },
            className
          )}
        >
          <input {...getInputProps()} />
          {isDragActive ? (
            <UploadArea title={uploadSectionContent.title} subTitle={uploadSectionContent.subTitle} />
          ) : (
            <>
              <Image
                width={100}
                height={148}
                src="/next-assets/landing/cta/offer-of-employment.png"
                alt="Document"
                className="absolute top-24.5 left-15.5 -rotate-10 rounded-md border border-[rgba(0,0,0,0.03)] max-md:top-47 max-md:-left-10 max-sm:hidden"
                unoptimized
              />
              <div className="flex items-center justify-center gap-10 max-md:flex-col max-md:gap-6">
                <CtaButton
                  theme={theme === 'periwinkle' ? 'lilac' : theme}
                  onClick={onClick(open)}
                  cta={mode}
                  className="max-xs:py-4"
                  loading={uploadSectionContent.disabled}
                />
                {secondaryCta}
              </div>
              {errorMessage && (
                <p className="font-regular text-system-error max-xs:items-start mt-4 flex items-center justify-center gap-1.5 text-sm">
                  <TriangleAlertIcon className="text-system-error max-xs:mt-1 size-3.5" /> {errorMessage}
                </p>
              )}
              <Icon
                className={cn('max-xs:hidden absolute -top-2 right-9.5 h-16 w-31 max-md:-right-10.5', iconClassName)}
              />
            </>
          )}
        </section>
      )}
    </Dropzone>
  );
};
