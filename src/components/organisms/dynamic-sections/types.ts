import { type ReactNode } from 'react';

import { type BannerCardItem, type SmallBannerCardItem } from './banner-cards/banner-cards';
import { type FaqItem } from './faq/faq';
import { type ComplexFeature, type FeatureItem } from './features/features';
import { type StepLayout } from './how-it-works/components';
import { type HowItWorksStep } from './how-it-works/how-it-works';
import { type HeroFormField } from './hero/components/hero-form/types';
import { type PromoItem } from './promo/promo';
import { type SolutionItem } from './solutions/solutions';
import { type ChecklistProps, type ComparingPlansProps } from './table/components';

export type SectionIndent = 'short' | 'long';

export type BannerCardsSection = {
  bigCards: BannerCardItem[];
  mediumCards: BannerCardItem[];
  smallCards?: SmallBannerCardItem[];
};

export type ComparisonSection = {
  title?: string;
  subtitle?: ReactNode;
};

export type SecondaryUploadAction = 'none' | 'demo' | 'create';

export type UploadCtaSettings = {
  formats?: 'pdf' | 'office' | 'any';
  pdfContentEditByDefault?: boolean;
  secondaryAction?: SecondaryUploadAction;
};

export type CtaCardSection = UploadCtaSettings & {
  kind?: 'card';
  type?: 'upload' | 'signup';
  blockVariant: 'sign' | 'edit';
};

export type CtaBannerSection = {
  kind: 'banner';
  title: string;
  buttonText: string;
};

export type CtaSection = CtaCardSection | CtaBannerSection;

export type FaqSection = {
  items: FaqItem[];
  variant?: 'list' | 'accordion';
  titleVariant?: 'line' | 'centered';
};

export type FeaturesSection = {
  rows: { items: FeatureItem[] }[];
  complexFeature?: ComplexFeature | null;
  indent?: SectionIndent;
};

export type HeroCta = UploadCtaSettings & {
  type: 'upload' | 'signup' | 'button';
};

export type HeroFormData = {
  type: 'long' | 'short';
  buttonText: string;
  fields: HeroFormField[];
};

export type HeroSection = {
  title?: string;
  titleTag?: 'h1' | 'h2';
  description?: string;
  imgWithBackground?: boolean;
  imgMobileSrc?: string;
  imgTabletSrc?: string;
  imgDesktopSrc?: string;
  form?: HeroFormData | null;
  cta?: HeroCta | null;
  indent?: SectionIndent;
};

export type HowItWorksSection = {
  title: string;
  description: string;
  layout: StepLayout;
  steps: HowItWorksStep[];
};

export type PromoSection = {
  title?: string;
  description?: string;
  items?: PromoItem[];
  buttonText?: string;
  buttonCaption?: string;
};

export type SecureTrustedSection = {
  show: boolean;
};

export type SolutionsSectionData = {
  title?: string;
  items: SolutionItem[];
  hasTemplatesFooter?: boolean;
};

export type CustomHtmlSection = {
  html: string;
};

export type TableSection = {
  title: string;
  subtitle: string;
} & (({ variant: 'comparing-plans' } & ComparingPlansProps) | ({ variant: 'checklist' } & ChecklistProps));

export type DynamicSection =
  | { id: string; type: 'hero'; data: HeroSection }
  | { id: string; type: 'promo'; data: PromoSection }
  | { id: string; type: 'secure-trusted'; data: SecureTrustedSection }
  | { id: string; type: 'comparison'; data: ComparisonSection }
  | { id: string; type: 'how-it-works'; data: HowItWorksSection }
  | { id: string; type: 'table'; data: TableSection }
  | { id: string; type: 'faq'; data: FaqSection }
  | { id: string; type: 'cta'; data: CtaSection }
  | { id: string; type: 'features'; data: FeaturesSection }
  | { id: string; type: 'banner-cards'; data: BannerCardsSection }
  | { id: string; type: 'solutions'; data: SolutionsSectionData }
  | { id: string; type: 'custom-html'; data: CustomHtmlSection };
