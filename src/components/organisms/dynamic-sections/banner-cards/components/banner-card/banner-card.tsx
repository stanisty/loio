import Link from 'next/link';

import { Button } from '@/components/atoms/button';
import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';

export type BannerCardSize = 'big' | 'medium';

export type BannerCardColor =
  | 'paper'
  | 'magnolia'
  | 'plum'
  | 'melon'
  | 'lemon'
  | 'dune'
  | 'emerald'
  | 'ice'
  | 'blue'
  | 'periwinkle';

type Props = {
  title: string;
  description: string;
  size: BannerCardSize;
  color?: BannerCardColor;
  href: string;
  className?: string;
};

export const BannerCard = ({ title, description, size, color = 'paper', href, className }: Props) => {
  return (
    <Link
      href={href}
      className={cn(
        'rounded-2lg flex cursor-pointer flex-col items-start gap-10 text-left transition-[border-radius,background-color,opacity] duration-(--duration-slow) ease-standard hover:rounded-[20px] active:rounded-[20px] active:opacity-85',
        {
          'w-94 px-6 pt-10 pb-6 max-md:w-full': size === 'big',
          'max-xs:h-78 h-100 w-69 p-6 max-md:h-80 max-md:w-full max-sm:h-auto': size === 'medium',
          'bg-paper-100 hover:bg-paper-200 active:bg-paper-200': color === 'paper',
          'bg-roles-lilac-magnolia-1 hover:bg-roles-lilac-magnolia-2 active:bg-roles-lilac-magnolia-2':
            color === 'magnolia',
          'bg-roles-plum-fairy-1 hover:bg-roles-plum-fairy-2 active:bg-roles-plum-fairy-2': color === 'plum',
          'bg-roles-melon-seashell-1 hover:bg-roles-melon-seashell-2 active:bg-roles-melon-seashell-2':
            color === 'melon',
          'bg-roles-sunset-lemon-1 hover:bg-roles-sunset-lemon-2 active:bg-roles-sunset-lemon-2': color === 'lemon',
          'bg-roles-dune-alabaster-1 hover:bg-roles-dune-alabaster-2 active:bg-roles-dune-alabaster-2':
            color === 'dune',
          'bg-roles-emerald-celadon-1 hover:bg-roles-emerald-celadon-2 active:bg-roles-emerald-celadon-2':
            color === 'emerald',
          'bg-roles-ice-cyan-1 hover:bg-roles-ice-cyan-2 active:bg-roles-ice-cyan-2': color === 'ice',
          'bg-roles-blue-azure-1 hover:bg-roles-blue-azure-2 active:bg-roles-blue-azure-2': color === 'blue',
          'bg-roles-periwinkle-lavender-1 hover:bg-roles-periwinkle-lavender-2 active:bg-roles-periwinkle-lavender-2':
            color === 'periwinkle',
        },
        className
      )}
    >
      <div className="flex w-full flex-1 flex-col items-start gap-3">
        <p className={cn('text-dark-700 w-full text-2xl font-semibold', size === 'medium' && 'max-xs:text-xl')}>
          {title}
        </p>
        <p className={cn('text-black-600 w-full flex-1 font-medium', size === 'big' ? 'text-base' : 'text-sm')}>
          {description}
        </p>
      </div>
      <Button
        asChild
        variant="secondary"
        className="bg-black-50 text-dark-700 shrink-0 border-0 pr-2 pl-3"
        tabIndex={-1}
        aria-hidden
      >
        <span>
          Learn more
          <ChevronMIcon className="size-4 -rotate-90" />
        </span>
      </Button>
    </Link>
  );
};
