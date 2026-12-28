'use client';

import Image from 'next/image';

import { RtbQuote } from './components';
import { abbreviateNumber } from './utils';

import { type SecureTrustedSection } from '../types';
import type { PressPost } from '@/types';

type Props = SecureTrustedSection & {
  usersCount?: number;
  pressPosts?: PressPost[];
};

export const SecureTrusted = ({ usersCount, pressPosts }: Props) => (
  <section className="max-xs:pt-14 relative mx-auto max-w-312 pt-20">
    <Image
      width={206}
      height={92}
      alt=""
      src={'/next-assets/landing/rtb/compliance.png'}
      className="absolute -top-11.5 left-1/2 -translate-x-1/2"
    />
    <h3 className="text-4-xl text-dark-700 max-xs:text-3xl mb-3 text-center font-semibold">
      Secure & trusted <br className="max-xs:block hidden" /> by{' '}
      {`${usersCount ? abbreviateNumber(usersCount, true) : '130,000'}`}+ users
    </h3>
    <p className="text-dark-400 max-xs:mb-14 max-xs:px-5 max-xs:text-base max-xs:font-regular mb-17 text-center text-lg font-normal">
      Loio follows global laws for eSignature compliance and data protection.
    </p>
    <ul className="scrollbar-hide max-xs:grid-cols-[280px_280px_280px] max-xs:gap-4 max-xs:px-5 grid h-120 grid-cols-[384px_384px_384px] gap-6 overflow-auto max-md:h-99 max-md:grid-cols-[320px_320px_320px] max-md:px-10">
      {pressPosts?.map(({ press, quote, publicationLink }, index) => (
        <li key={index} className="h-full">
          <RtbQuote press={press} quote={quote} publicationLink={publicationLink} />
        </li>
      ))}
    </ul>
  </section>
);
