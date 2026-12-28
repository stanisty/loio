'use client';

import { type ComponentProps, useCallback, useEffect, useMemo, useState } from 'react';
import { type SidebarContextProps } from '@/types';
import { SidebarContext } from '@/context';
import { cn } from '@/lib/utils';

type Props = ComponentProps<'div'> & {
  defaultOpen?: boolean;
};

const SIDEBAR_KEYBOARD_SHORTCUT = 'b';

export const SidebarContextProvider = (props: Props) => {
  const { className, children } = props;

  const [openMobile, setOpenMobile] = useState(false);

  const toggleSidebar = useCallback(() => {
    setOpenMobile((open) => !open);
  }, [setOpenMobile]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  const contextValue = useMemo<SidebarContextProps>(
    () => ({
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [openMobile, setOpenMobile, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      {/*<TooltipProvider delayDuration={0}>*/}
      <div data-slot="sidebar-wrapper" className={cn('flex min-h-svh w-full bg-inherit', className)} {...props}>
        {children}
      </div>
      {/*</TooltipProvider>*/}
    </SidebarContext.Provider>
  );
};
