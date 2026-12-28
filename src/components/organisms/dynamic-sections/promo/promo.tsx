import { useMemo } from 'react';

import { BaseCheckIcon } from '@/icons';
import Image from 'next/image';

import { Button } from '@/components/atoms/button';
import { cn } from '@/lib/utils';

export type PromoItem = {
  text: string;
};

type Props = {
  title?: string;
  description?: string;
  items?: PromoItem[];
  buttonText?: string;
  buttonCaption?: string;
  templatesCount?: number;
  abbreviateNumber: (value: number, skipOptions?: boolean) => string;
  onClick: () => void;
  className?: string;
}

export const Promo = ({
  title,
  description,
  items,
  buttonText,
  buttonCaption,
  templatesCount,
  abbreviateNumber,
  onClick,
  className,
}: Props) => {
  const content = useMemo(
    () =>
      items?.length
        ? items.map(({ text }) => text)
        : [
            'Unlimited PDF editing',
            'AI document review: summaries, red flags, and key terms',
            'eSignatures: Sign docs yourself or send to multiple parties',
            `Full access to ${templatesCount ? abbreviateNumber(templatesCount, true) : '2,500'}+ lawyer-vetted templates`,
            'Secure document storage and verifiable audit trails',
          ],
    [items, templatesCount, abbreviateNumber]
  );

  return (
    <section
      className={cn(
        'rounded-[20px] bg-paper-100 mx-auto mb-50 flex max-w-350 gap-20 p-25 max-md:relative max-md:mb-40 max-md:flex-col max-md:gap-15 max-md:px-10 max-md:pt-20 max-md:pb-10 max-xs:mb-25 max-xs:gap-12 max-xs:px-4 max-xs:pt-15 max-xs:pb-4',
        className
      )}
    >
      <div className="flex-1">
        <Image
          src="/next-assets/logo/loio-badge.png"
          width={72}
          height={80}
          alt=""
          className="mb-10 h-20 w-18 max-md:absolute max-md:-top-10 max-md:left-1/2 max-md:mb-0 max-md:-translate-x-1/2 max-xs:right-6.5 max-xs:left-auto max-xs:translate-x-0 max-xs:rotate-10"
        />
        <div className="w-100 max-md:w-auto max-md:px-10 max-xs:px-3">
          <h2 className="text-4-xl text-dark-700 mb-3 font-semibold max-md:text-center max-xs:text-left max-xs:text-3xl">
            {title || (
              <>
                Get 14 days <br className="max-xs:block hidden" /> of Loio <br className="max-md:hidden" /> Pro for free
              </>
            )}
          </h2>
          <p className="text-black-600 max-md:text-center max-xs:text-left max-xs:text-base max-xs:font-regular text-lg font-normal">
            {description ||
              'Unlock full access to every feature. If Loio works for you, your annual subscription will begin automatically after the trial. If it doesn’t, cancel before day 14 and you won’t be charged a cent.'}
          </p>
        </div>
      </div>
      <div className="rounded-2lg bg-white-850 w-140 px-12 py-10 max-md:w-auto max-xs:p-7">
        <p className="text-black-600 mb-6 text-base font-medium">What’s included:</p>
        <ul>
          {content.map((value, index) => (
            <li
              className="text-dark-700 font-regular mb-4 flex items-center gap-3 text-base max-xs:items-start"
              key={index}
            >
              <BaseCheckIcon className="text-dark-100 my-1 size-4" /> <p className="max-xs:flex-1">{value}</p>
            </li>
          ))}
        </ul>
        <div className="border-grey-400 mb-4 w-full border-b pt-5 max-xs:hidden" />
        <div className="pt-5">
          <Button size="lg" className="mb-5 h-14 w-full py-4 text-base font-semibold" onClick={onClick}>
            {buttonText || 'Start my free 14-day trial'}
          </Button>
          <p className="text-black-600 font-regular text-center text-sm">{buttonCaption || '$0 today. Cancel anytime.'}</p>
        </div>
      </div>
    </section>
  );
};
