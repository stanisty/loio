import type { ElementType, ReactNode } from 'react';

export type View = "popover" | "sheet";

export type BaseLandingFooterMainLink = {
  children: string;
  href?: string;
  className?: string;
  onClick?: () => void;
  blank?: boolean;
  scroll?: boolean;
  rel?: string;
  popoverContent?: { title: string; links: BaseLandingFooterMainLink[] };
};

export type BaseLandingFooterMainLinksSection = {
  title: string;
  key: string;
  links: BaseLandingFooterMainLink[];
  linkClassName?: string;
};

export type BaseLandingFooterSocial = {
  key: string;
  icon: ReactNode;
  href: string;
  label: string;
};

export type Props = {
  mainLinksSections: BaseLandingFooterMainLinksSection[];
  subLinks: BaseLandingFooterMainLink[];
  Link?: ElementType;
  socials: BaseLandingFooterSocial[];
  location?: string;
  contactEmail?: string;
  domain?: string;
  className?: string;
  hideLinks?: boolean;
};
