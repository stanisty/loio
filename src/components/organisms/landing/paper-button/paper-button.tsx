import { type ReactNode } from 'react';

import { ChevronMIcon } from '@/icons';
import Link from 'next/link';

import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  href: string;
};

export const PaperButton = ({ children, className, href }: Props) => {
  return (
    <Link
      href={href}
      className={cn(
        'flex w-fit cursor-pointer items-center gap-1.5 rounded-md bg-white-1000 px-5 py-3.5 text-sm font-medium text-dark-700 transition-colors hover:bg-white-750 active:bg-white-500 max-xs:w-auto max-xs:justify-center max-xs:py-2.5',
        className
      )}
    >
      {children}
      <ChevronMIcon className="size-4 -rotate-90" />
    </Link>
  );
};
