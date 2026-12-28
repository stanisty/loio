import { type ComponentType } from 'react';

import Link from 'next/link';

import { FileCopyIcon, FileEditIcon, FileSettingsIcon, FundsIcon, MagicIcon, QuillPenIcon } from '@/icons';
import { type Props as IconProps } from '@/icons/types';
import { cn } from '@/lib/utils';

export type SmallBannerCardIcon = 'esign' | 'pdf' | 'deals' | 'clm' | 'legalai' | 'templates';

const ICONS: Record<SmallBannerCardIcon, ComponentType<IconProps>> = {
  esign: QuillPenIcon,
  pdf: FileEditIcon,
  deals: FundsIcon,
  clm: FileSettingsIcon,
  legalai: MagicIcon,
  templates: FileCopyIcon,
};

type Props = {
  title: string;
  description: string;
  icon: SmallBannerCardIcon;
  href: string;
  className?: string;
};

export const SmallBannerCard = ({ title, description, icon, href, className }: Props) => {
  const Icon = ICONS[icon];

  return (
    <Link
      href={href}
      className={cn(
        'group border-grey-400 flex flex-col items-start gap-6 rounded-md border bg-surface-default px-5 pt-5 pb-6 text-left transition-[border-radius,background-color,opacity] duration-(--duration-slow) ease-standard',
        'hover:border-grey-200 hover:bg-grey-200 active:border-grey-200 active:bg-grey-200 active:shadow-[0_0_0_1px_white,0_0_0_3px_var(--color-sky-200)]',
        className
      )}
    >
      <Icon width={20} height={20} className="text-dark-700 shrink-0" />
      <div className="flex w-full flex-col gap-1.5">
        <p className="text-dark-700 group-active:text-dark-600 text-xl font-semibold tracking-[-0.3px]">{title}</p>
        <p className="text-dark-400 text-sm font-normal">{description}</p>
      </div>
    </Link>
  );
};
