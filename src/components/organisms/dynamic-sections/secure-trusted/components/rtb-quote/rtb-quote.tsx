import Image from 'next/image';
import Link from 'next/link';

import { type PressPost } from '@/types';
import { cn } from '@/lib/utils';

type Props = Pick<PressPost, 'press' | 'quote' | 'publicationLink'> & {
  className?: string;
};

export const RtbQuote = ({ press, quote, publicationLink, className }: Props) => (
  <Link
    href={publicationLink}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      'rounded-2lg bg-paper-100 flex h-full cursor-pointer flex-col px-5 pt-6 pb-1 transition-[border-radius,background-color,opacity] duration-(--duration-slow) ease-standard hover:rounded-[20px] hover:bg-paper-200 active:rounded-[20px] active:bg-paper-200 active:opacity-85 max-md:px-6',
      className
    )}
  >
    <div className="mb-4 flex items-center gap-3">
      <Image width={20} height={20} alt="" src={press.logo.url} />
      <p className="text-dark-400 text-base font-semibold">{press.name}</p>
    </div>
    <p className="text-dark-700 mb-6 h-full text-xl font-medium">{quote}</p>
    <p className="text-4-xl text-dark-400 text-right font-semibold">”</p>
  </Link>
);
