'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/atoms';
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

export const PopoverFooterLink = ({ popoverContent, Link = 'a', linkStyles, className, children }: Props) => {
  const [open, setOpen] = useState(false);

  if (!popoverContent) {
    return null;
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="w-fit">
          <li className="contents">
            <p className={cn(linkStyles, 'flex items-center gap-1', className)}>
              {children}
              <ChevronMIcon className="size-4 rotate-270" />
            </p>
          </li>
        </PopoverTrigger>
        <PopoverContent className="max-xs:hidden flex flex-col px-2 py-1" side="right" sideOffset={8}>
          {popoverContent.links.map(({ children, blank, scroll, className, ...rest }, index) => (
            <li className="contents" key={index}>
              <Link
                {...rest}
                {...(blank && { target: '_blank' })}
                scroll={scroll}
                className={cn(
                  'text-dark-800 hover:bg-grey-300 rounded-md p-2 text-sm font-medium transition-colors',
                  className
                )}
              >
                {children}
              </Link>
            </li>
          ))}
        </PopoverContent>
      </Popover>
      {!open && (
        <ul className={'sr-only'}>
          {popoverContent.links.map(({ children, href }, index) => (
            <li key={index}>
              <a href={href}>{children}</a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
