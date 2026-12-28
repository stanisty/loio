import { Button, Container } from '../../atoms';
import { ArrowIcon } from '@/icons';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils.ts';
import { Logo } from '@/components/atoms/logo';

import { Logo as InternalLogo } from './components';
import type { LogoWrapper } from '@/types';
import type { BaseHeaderButtonItem } from './types';

type Props = {
  search?: ReactNode;
  topRightNode?: ReactNode | ReactNode[];
  topRightClassName?: string;
  buttons?: BaseHeaderButtonItem[];
  logo?: ReactNode;
  menuItems?: ReactNode | ReactNode[];
  searchAndMenuItemsClassName?: string;
  logoWrapperClassName?: string;
  className?: string;
  onBack?: () => void;
  leftLogoNode?: ReactNode;
  logoWrapper?: LogoWrapper;
  contentClassName?: string;
  headerClassName?: string;
};

export const BaseHeader = (props: Props) => {
  const {
    search,
    topRightNode,
    buttons,
    logo = <Logo />,
    menuItems,
    logoWrapperClassName = 'hidden max-lg:block',
    className,
    topRightClassName,
    searchAndMenuItemsClassName,
    onBack,
    leftLogoNode,
    logoWrapper,
    contentClassName,
    headerClassName
  } = props;

  return (
    <header className={cn('h-16 bg-background', headerClassName)}>
      <Container
        className={cn(
          'bg-background flex z-50 h-16 sticky justify-between items-center py-3 top-0 right-0 gap-2 left-[var(--sidebar)] max-md:left-0',
          className
        )}
      >
        <div className={cn('contents', onBack && 'flex items-center gap-2 w-full', contentClassName)}>
          {onBack && (
            <div className="flex gap-1 items-center">
              <Button onClick={onBack} variant="ghost">
                <div className="size-4">
                  <ArrowIcon color="currentColor" />
                </div>
                Back
              </Button>
            </div>
          )}
          <div className={cn('', logoWrapperClassName)}>
            {leftLogoNode}
            <InternalLogo logo={logo} logoWrapper={logoWrapper} />
          </div>

          <div className={cn('contents', searchAndMenuItemsClassName)}>
            {menuItems}
            {search}
          </div>
          <div className="flex gap-3 max-md:hidden">
            {!!buttons?.length && buttons.map(({ key, ...rest }) => <Button key={key} {...rest} />)}
          </div>
          {topRightNode && <div className={cn('flex gap-3 ml-2.5 max-lg:ml-1', topRightClassName)}>{topRightNode}</div>}
        </div>
      </Container>
    </header>
  );
};
