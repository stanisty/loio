'use client';

import { createContext, useContext } from 'react';

export interface ResponsiveDropdownContextValue {
  isResponsive: boolean;
  variant?: 'default' | 'dark' | 'black';
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export const ResponsiveDropdownContext = createContext<ResponsiveDropdownContextValue | undefined>(undefined);

export const useResponsiveDropdownContext = () => {
  const context = useContext(ResponsiveDropdownContext);
  if (!context) {
    throw new Error('ResponsiveDropdown components must be used within ResponsiveDropdown');
  }
  return context;
};

// Radio Group Context
interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | undefined>(undefined);

export const useRadioGroupContext = () => {
  return useContext(RadioGroupContext);
};
