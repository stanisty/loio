import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import { Button } from '../button';
import { ArrowIcon } from '@/icons';
import type { ElementType } from 'react';
import { LinkBannerIcon } from './link-banner-icon';

const bannerVariants = cva('h-full flex flex-col p-4 rounded-xs-2 transition-[background-color]', {
  variants: {
    color: {
      azure: 'bg-azure-100 hover:bg-azure-200',
      magnolia: 'bg-magnolia-100 hover:bg-magnolia-200',
      tea: 'bg-tea-100 hover:bg-tea-200',
    },
  },
  defaultVariants: {
    color: 'tea',
  },
});

type Props = {
  color?: 'tea' | 'magnolia' | 'azure';
  title: string;
  description: string;
  buttonTitle?: string;
  onClick?: () => void;
  Link?: ElementType;
  href?: string;
};

export const LinkBanner = (props: Props) => {
  const { buttonTitle, description, title, color, onClick, Link, href } = props;

  return (
    <div className={cn(bannerVariants({ color }), { 'relative max-md:overflow-hidden': color === 'azure' })}>
      <div className={cn('relative z-10 flex w-full flex-1 flex-col gap-2', { 'max-xs:z-10': color === 'azure' })}>
        <p className="text-dark-800 text-base font-medium">{title}</p>
        <p className="font-regular text-dark-800 text-xs leading-5">{description}</p>
      </div>

      {Link && (
        <Button asChild className="mt-8 max-md:mt-3" size="sm" variant="ghost">
          <Link href={href} onClick={onClick}>
            {buttonTitle}
            <ArrowIcon color="currentColor" className="rotate-180" />
          </Link>
        </Button>
      )}
      {color === 'azure' && <LinkBannerIcon className="absolute right-0 bottom-0 z-0" />}
    </div>
  );
};
