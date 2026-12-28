'use client';

import { type ComponentProps, useMemo } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { DropdownMenuContextProvider } from '@/components/atoms/dropdown-menu';

type DropdownMenuProps = ComponentProps<typeof DropdownMenuPrimitive.Root> & {
  variant?: 'default' | 'dark' | 'black';
};

export const DropdownMenu = (props: DropdownMenuProps) => {
  const { variant = 'default' } = props;

  const providerValue = useMemo(() => ({ menuVariant: variant }), [variant]);

  return (
    <DropdownMenuContextProvider value={providerValue}>
      <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
    </DropdownMenuContextProvider>
  );
};
