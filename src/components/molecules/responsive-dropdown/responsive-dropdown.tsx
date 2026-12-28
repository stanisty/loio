'use client';

import { useCallback, useMemo, useState } from 'react';
import { DropdownMenu, Dialog } from '@/components/atoms';
import { ResponsiveDropdownContext } from '@/components';
import type { ResponsiveDropdownProps } from '@/components';

export const ResponsiveDropdown = (props: ResponsiveDropdownProps) => {
  const {
    isResponsive,
    variant = 'default',
    open: controlledOpen,
    onOpenChange,
    defaultOpen,
    modal = true,
    children,
  } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);

  const isOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;

  const setIsOpen = useCallback(
    (value: boolean) => {
      if (controlledOpen === undefined) {
        setUncontrolledOpen(value);
      }
      onOpenChange?.(value);
    },
    [controlledOpen, onOpenChange]
  );

  const contextValue = useMemo(
    () => ({
      isResponsive,
      variant,
      isOpen,
      setIsOpen,
    }),
    [isResponsive, variant, isOpen, setIsOpen]
  );

  return (
    <ResponsiveDropdownContext.Provider value={contextValue}>
      {isResponsive ? (
        <Dialog open={isOpen} onOpenChange={setIsOpen} modal={modal}>
          {children}
        </Dialog>
      ) : (
        <DropdownMenu variant={variant} open={isOpen} onOpenChange={setIsOpen}>
          {children}
        </DropdownMenu>
      )}
    </ResponsiveDropdownContext.Provider>
  );
};
