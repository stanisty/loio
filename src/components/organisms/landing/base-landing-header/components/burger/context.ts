"use client";

import { createContext, useContext, useMemo } from 'react';

export type BurgerContextData = {
  setBurgerOpen: (isOpen: boolean) => void
}

export const BurgerContext = createContext<BurgerContextData>({
  setBurgerOpen: () => {},
});

export const useBurgerContext = () => {
  const { setBurgerOpen } = useContext(BurgerContext);

  return useMemo(() => ({
    open: () => setBurgerOpen(true),
    close: () => setBurgerOpen(false),
  }), [setBurgerOpen]);
}
