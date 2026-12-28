'use client';

import { BaseHeader, BaseLandingSearch, type BaseLandingHeaderSearch } from '@/components/organisms';

import { memo, type ReactNode, useMemo } from 'react';
import type { BaseLandingHeaderButtonItem, BaseLandingHeaderLink } from './types';
import { MenuItem } from './components';
import { Burger } from './components/burger/burger';
import { Button } from '@/components/atoms/button';
import { useBreakpoint, useDeviceType } from '@/hooks';
import { Logo, NavigationMenu, NavigationMenuList } from '@/components/atoms';
import type { LogoWrapper } from '@/types';
import { cn } from '@/lib/utils';

type Props = {
  links: BaseLandingHeaderLink[];
  search?: BaseLandingHeaderSearch;

  buttons: BaseLandingHeaderButtonItem[];

  logo?: ReactNode;
  loggedInTopRightNode?: ReactNode | null;
  logoWrapper?: LogoWrapper;
  fullWidth?: true;
  topRightBurgerNode?: ReactNode;
  className?: string;
  containerClassName?: string;
};

const BREAKPOINTS_SLICE = {
  '2xl': 4,
  xl: 4,
  lg: 3,
  md: 0,
  sm: 0,
  xs: 0,
  '2xs': 0,
} as const;

export const BaseLandingHeader = memo((props: Props) => {
  const {
    links,
    search,
    buttons,
    logo = <Logo icon={{ background: true }} />,
    loggedInTopRightNode,
    logoWrapper,
    fullWidth,
    topRightBurgerNode,
    className,
    containerClassName,
  } = props;
  const breakpoint = useBreakpoint();
  const deviceType = useDeviceType(50);

  const isNotDesktop = deviceType !== 'desktop';

  const mainLinks = useMemo(() => {
    const sliceTo = BREAKPOINTS_SLICE[breakpoint] ?? 0;

    return links.slice(0, sliceTo);
  }, [links, breakpoint]);

  const burgerLinks = useMemo(() => {
    const sliceTo = BREAKPOINTS_SLICE[breakpoint] ?? 0;

    return links.slice(sliceTo);
  }, [breakpoint, links]);

  const renderLinks = useMemo(() => mainLinks.map((link) => <MenuItem link={link} key={link.key} />), [mainLinks]);

  return (
    <BaseHeader
      logoWrapper={logoWrapper}
      leftLogoNode={
        <div className="hidden items-center max-md:flex">
          <Burger
            logo={logo}
            buttons={buttons}
            links={burgerLinks}
            isNotDesktop={isNotDesktop}
            iconVariant="secondary"
            topRightBurgerNode={topRightBurgerNode}
          />
        </div>
      }
      logo={logo}
      logoWrapperClassName="gap-6 flex items-center justify:center"
      className={cn('static', containerClassName)}
      headerClassName={cn('sticky top-0 w-full z-10', className)}
      contentClassName={cn(!fullWidth && 'max-w-300', 'max-lg:gap-1 flex max-xl:max-w-auto mx-auto w-full')}
      search={!!search && <BaseLandingSearch {...search} />}
      searchAndMenuItemsClassName="ml-12 max-lg:ml-4 flex-1 flex justify-between max-md:flex-1 max-md:justify-end"
      menuItems={
        <>
          <NavigationMenu className={'flex-1 max-lg:mr-3 max-md:hidden'} viewport={false}>
            <NavigationMenuList>
              {renderLinks}

              {!!burgerLinks.length && (
                <Burger
                  logo={logo}
                  buttons={buttons}
                  links={burgerLinks}
                  isNotDesktop={isNotDesktop}
                  topRightBurgerNode={topRightBurgerNode}
                />
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </>
      }
      topRightNode={
        loggedInTopRightNode ||
        (!!buttons?.length && (
          <div className="flex gap-2 max-lg:gap-2">
            {buttons.map(({ key, ...props }) => (
              <Button {...props} key={key} />
            ))}
          </div>
        ))
      }
    />
  );
});
