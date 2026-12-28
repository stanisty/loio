'use client';

import type { BaseLandingHeaderLink } from '../../types';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '@/components/atoms';
import { ChevronMIcon } from '@/icons';
import { memo, useState } from 'react';
import { cn } from '@/lib/utils.ts';

type Props = {
  link: BaseLandingHeaderLink;
  isBurger?: true;
};

export const MenuItem = memo((props: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const {
    link: { title, href, Wrapper = 'a', content, triggerClassName, contentClassName , shouldBeMounted },
    isBurger,
  } = props;

  if (!isBurger) {
    return (
      <NavigationMenuItem>
        {content ? (
          <NavigationMenuTrigger
            className={triggerClassName}
            onClick={(event) => {
              if ((event.nativeEvent as PointerEvent).pointerType === 'mouse') {
                event.preventDefault();
              }
            }}
          >
            {title}
          </NavigationMenuTrigger>
        ) : (
          <NavigationMenuLink asChild>
            <Wrapper className="rounded-md px-4 py-2 text-sm font-medium text-dark-800 hover:bg-grey-300" href={href}>
              {title}
            </Wrapper>
          </NavigationMenuLink>
        )}

        {content && <NavigationMenuContent className={cn(contentClassName)}>{content}</NavigationMenuContent>}

        {shouldBeMounted && content && (
          <div className="invisible pointer-events-none opacity-0 h-0 overflow-hidden w-0">{content}</div>
        )}
      </NavigationMenuItem>
    );
  }

  return (
    <li className={cn('hover:transition-[background-color] duration-(--duration-slow) rounded-md', isOpened && 'bg-grey-100')}>
      <HoverCard openDelay={100} onOpenChange={setIsOpened} open={isOpened}>
        <HoverCardTrigger asChild>
          <Wrapper
            href={href}
            className={cn(
              'text-dark-800 py-2.5 px-3 text-sm font-medium whitespace-nowrap flex gap-1 items-center max-lg:gap-2',
              isBurger && 'w-full justify-between h-9 px-3'
            )}
          >
            {title}

            {content && (
              <ChevronMIcon
                className={cn(
                  'transition-rotate duration-(--duration-slow) -translate-y-0.5',
                  isOpened && 'rotate-180',
                  isBurger && '-rotate-90'
                )}
              />
            )}
          </Wrapper>
        </HoverCardTrigger>

        {content && (
          <HoverCardContent
            side={isBurger ? 'left' : 'bottom'}
            className="border border-grey-600"
            sideOffset={isBurger ? undefined : 10}
            align="start"
          >
            {content}
          </HoverCardContent>
        )}
      </HoverCard>
    </li>
  );
});
