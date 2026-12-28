'use client';
import { createContext, type Dispatch, type SetStateAction } from 'react';

type ComposedDropdownContextValue = {
  sheetOpen: boolean;
  setSheetOpen: Dispatch<SetStateAction<boolean>>;
  setDropdownOpen: Dispatch<SetStateAction<boolean>>;
};

export const ComposedDropdownContext = createContext<ComposedDropdownContextValue>({
  sheetOpen: false,
  setSheetOpen: () => {},
  setDropdownOpen: () => {},
});
