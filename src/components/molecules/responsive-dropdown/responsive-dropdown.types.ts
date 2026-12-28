import type { ComponentProps, ReactNode } from 'react';
import type { DialogTrigger, DropdownMenuTrigger, DropdownMenuContent } from '@/components/atoms';

// Base props for all components
export interface ResponsiveComponentProps {
  className?: string;
}

// Root component props
export interface ResponsiveDropdownProps {
  isResponsive: boolean;
  variant?: 'default' | 'dark' | 'black';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  modal?: boolean;
  children: ReactNode;
}

// Trigger props
export type ResponsiveDropdownTriggerProps = {
  children: ReactNode;
  asChild?: boolean;
  className?: string;
} & Partial<ComponentProps<typeof DropdownMenuTrigger>> &
  Partial<ComponentProps<typeof DialogTrigger>>;

// Content props
export type ResponsiveDropdownContentProps = {
  children: ReactNode;
  className?: string;
  // Desktop-specific
  side?: ComponentProps<typeof DropdownMenuContent>['side'];
  align?: ComponentProps<typeof DropdownMenuContent>['align'];
  sideOffset?: ComponentProps<typeof DropdownMenuContent>['sideOffset'];
  alignOffset?: ComponentProps<typeof DropdownMenuContent>['alignOffset'];
  collisionPadding?: ComponentProps<typeof DropdownMenuContent>['collisionPadding'];
  // Mobile-specific
  showCloseButton?: boolean;
};

// Item props
export type ResponsiveDropdownItemProps = {
  children: ReactNode;
  onClick?: (event: Event) => void;
  onSelect?: (event: Event) => void;
  disabled?: boolean;
  variant?: 'default' | 'destructive';
  inset?: boolean;
  className?: string;
};

// Label props
export type ResponsiveDropdownLabelProps = {
  children: ReactNode;
  inset?: boolean;
  className?: string;
};

// Mobile header props
export type ResponsiveDropdownHeaderProps = {
  children: ReactNode;
  inset?: boolean;
  onClose?: () => void;
  showClose?: boolean;
  className?: string;
};

// Separator props
export type ResponsiveDropdownSeparatorProps = ResponsiveComponentProps;

// Group props
export type ResponsiveDropdownGroupProps = {
  children: ReactNode;
  className?: string;
};

// Checkbox item props
export type ResponsiveDropdownCheckboxItemProps = {
  children: ReactNode;
  checked?: boolean | 'indeterminate';
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
};

// Radio group props
export type ResponsiveDropdownRadioGroupProps = {
  children: ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

// Radio item props
export type ResponsiveDropdownRadioItemProps = {
  children: ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
};

// Close props
export type ResponsiveDropdownCloseProps = {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
};

export type ResponsiveDropdownLinkItemProps = {
  children: ReactNode;
  href: string;
  target?: string;
  onClick?: (event: Event) => void;
  disabled?: boolean;
  variant?: 'default' | 'destructive';
  inset?: boolean;
  className?: string;
};
