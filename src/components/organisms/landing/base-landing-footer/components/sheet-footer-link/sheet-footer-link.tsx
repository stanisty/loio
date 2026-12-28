'use client';

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/atoms';
import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';
import type { BaseLandingFooterMainLink } from '../../types';
import { useState, type ElementType } from 'react';

type Props = {
  popoverContent: BaseLandingFooterMainLink['popoverContent'];
  Link?: ElementType;
  linkStyles: string;
  className?: string;
  children: string;
};

export const SheetFooterLink = ({ popoverContent, Link = 'a', linkStyles, className, children }: Props) => {
  const [open, setOpen] = useState(false);

  if (!popoverContent) {
    return null;
  }

  return (
    <li className="contents">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>
          <span className={cn(linkStyles, 'flex items-center gap-1', className)}>
            {children}
            <ChevronMIcon className="size-4 rotate-270" />
          </span>
        </SheetTrigger>
        <SheetContent
          aria-describedby={undefined}
          side="bottom"
          className="max-xs:right-4 max-xs:left-4 right-20 bottom-10.5 left-20 max-h-[calc(100%-84px)] gap-0 rounded-lg py-2"
          close={{ className: 'right-5 top-4.5' }}
        >
          <SheetTitle className="text-dark-800 mx-3 mb-3 py-4.5 pr-14 pl-2 text-sm font-medium">
            {popoverContent.title}
          </SheetTitle>
          <ul className="flex flex-col overflow-y-auto px-3">
            {popoverContent.links.map(({ children, blank, scroll, className, ...rest }, index) => (
              <li className="contents" key={index}>
                <Link
                  {...rest}
                  {...(blank && { target: '_blank' })}
                  scroll={scroll}
                  className={cn(
                    'text-dark-800 hover:bg-grey-300 rounded-md px-2 py-3 text-sm font-medium transition-colors',
                    className
                  )}
                >
                  {children}
                </Link>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
      {!open && (
        <ul className={'sr-only'}>
          {popoverContent.links.map(({ children, href }, index) => (
            <li key={index}>
              <a href={href}>{children}</a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
