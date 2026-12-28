'use client';

import { createContext, useContext } from 'react';

export type DropdownMenuContextValue = {
  menuVariant: 'default' | 'dark' | 'black';
};

const DropdownMenuContext = createContext<DropdownMenuContextValue | undefined>(undefined);

export const DropdownMenuContextProvider = DropdownMenuContext.Provider;

// eslint-disable-next-line react-refresh/only-export-components
export const useDropdownMenu = () => {
  const context = useContext(DropdownMenuContext);

  if (!context) {
    throw new Error(`useDropdownMenu must be used within DropdownMenuContextProvider`);
  }

  return context;
};
