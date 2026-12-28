import type { ElementType } from "react";

export type LogoWrapper = {
  Component: ElementType;
  href: string;
  'aria-label'?: string;
  onClick?: () => void;
  className?: string;
};