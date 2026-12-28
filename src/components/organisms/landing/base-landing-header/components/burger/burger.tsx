'use client';

import type { BaseLandingHeaderLink, BaseLandingHeaderButtonItem } from '../../types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/atoms';
import { BaseCloseIcon, OtherMenuIcon } from '@/icons';
import { MenuItem } from '..';
import { cn } from '@/lib/utils';
import {
  type ElementType,
  type FC,
  type ReactNode,
  useMemo,
  useState,
} from 'react';
import { type BurgerContextData, BurgerContext } from './context.ts';

type Props = {
  isNotDesktop: boolean;
  links: BaseLandingHeaderLink[];
  buttons: BaseLandingHeaderButtonItem[];
  logo?: ReactNode;
  iconVariant?: BaseLandingHeaderButtonItem['variant'];
  Link?: ElementType;
  topRightBurgerNode: ReactNode;
};

export const Burger = (props: Props) => {
  const [open, setOpen] = useState(false);
  const context: BurgerContextData = useMemo(() => ({setBurgerOpen: setOpen}), [])
  const {
    isNotDesktop,
    links,
    buttons,
    logo,
    iconVariant = 'ghost',
    topRightBurgerNode,
  } = props;

  if (isNotDesktop) {
    return (
      <Sheet onOpenChange={setOpen} open={open}>
        <SheetTrigger asChild>
          <Button size="icon-sm" variant={iconVariant} aria-label={open ? 'Close menu' : 'Open menu'}>
            <OtherMenuIcon />
          </Button>
        </SheetTrigger>

        <SheetContent hasClose={false} side="bottom" className="h-full rounded-none border-none">
          <BurgerContext.Provider value={context}>
            <div className="flex items-center gap-1 pr-4">
              <SheetTitle className="flex items-center px-4 py-3 gap-6 flex-1">
                <SheetClose asChild>
                  <Button size="icon" variant="secondary" aria-label="Close menu">
                    <BaseCloseIcon className="size-4" />
                  </Button>
                </SheetClose>
                {logo}
              </SheetTitle>
              {topRightBurgerNode}
            </div>
            <div className="flex-1 px-7 overflow-auto max-xs:px-4">
              <BurgerMenu links={links}/>
            </div>
            <div className="flex p-4 gap-3">
              {buttons.map(({ burgerClassName, key, ...props }) => (
                <Button
                  {...props}
                  onClick={() => {
                    setOpen(false);
                    props.onClick?.();
                  }}
                  key={key}
                  size="lg"
                  className={cn('flex-1', burgerClassName)}
                />
              ))}
            </div>
          </BurgerContext.Provider>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon-sm" variant={iconVariant} aria-label="Menu">
          <OtherMenuIcon />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="p-2 border border-grey-600">
        <BurgerContext.Provider value={context}>
          <ul>
            {links.map((link) => (
              <MenuItem isBurger link={link} key={link.key} />
            ))}
          </ul>
        </BurgerContext.Provider>
      </PopoverContent>
    </Popover>
  );
};

export interface BurgerMenuProps {
  links: BaseLandingHeaderLink[];
}

export const BurgerMenu: FC<BurgerMenuProps> = ({links}) => {
  return (
    <Accordion type="single" collapsible className="w-full flex flex-col gap-6" defaultValue="0">
      {links.map((link, index) => {
        const Wrapper = link.Wrapper ?? 'a';

        return link.content ? (
          <AccordionItem className="border-b-0" key={link.key} value={index.toString()}>
            <AccordionTrigger iconClassName="size-6" className="text-2xl font-medium py-0 ">
              {link.title}
            </AccordionTrigger>
            <AccordionContent>{link.content}</AccordionContent>
          </AccordionItem>
        ) : (
          <Wrapper key={link.key} href={link.href} className="text-2xl text-dark-800 font-medium">
            {link.title}
          </Wrapper>
        )
      })}
    </Accordion>
  )
}
