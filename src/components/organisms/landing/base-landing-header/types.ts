import type {ComponentProps, ElementType, ReactNode} from "react";
import {Button} from "@/components";

export type BaseLandingHeaderLink = {
  title: string;
  href: string;
  content?: ReactNode;
  key: string;
  Wrapper?: ElementType;
  contentClassName?: string
  shouldBeMounted?: true
  triggerClassName?: string;
};

export type BaseLandingHeaderButtonItem = {
  key: string;
  variant?: ComponentProps<typeof Button>["variant"];
  children: string | ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  leftIcon?: ReactNode;
  size?: ComponentProps<typeof Button>["size"];
  className?: string;
  burgerClassName?: string;
  rightIcon?: ReactNode;
};
