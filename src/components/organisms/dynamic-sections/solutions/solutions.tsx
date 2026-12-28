import { type ReactNode } from 'react';

import { EditContentIcon, SendPlane2Icon, SignLineIcon, SparklesIcon } from '@/icons';

import { SolutionsSection, type SolutionsBlockProps } from '../../landing';
import { type SolutionsSectionData } from '../types';

export type SolutionItem = {
  title?: string;
  description?: string;
  buttonTitle?: string;
  linkHref?: string;
  bgColor: SolutionsBlockProps['bgColor'];
  icon: 'edit' | 'sign' | 'ai' | 'request';
  imgSrc?: string;
};

const ICONS = {
  edit: EditContentIcon,
  sign: SignLineIcon,
  ai: SparklesIcon,
  request: SendPlane2Icon,
};

type Props = SolutionsSectionData & {
  className?: string;
  footer?: ReactNode;
};

export const SectionSolutions = ({ title, items, className, footer }: Props) => (
  <SolutionsSection
    className={className}
    title={title}
    footer={footer}
    content={items.map(({ icon, ...item }) => ({
      ...item,
      Icon: ICONS[icon],
      className: 'last:mb-0 max-xs:mb-15',
    }))}
  />
);
