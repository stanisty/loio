'use client';

import { Button } from '../../../atoms';
import { type ComponentProps, type ElementType, useState } from 'react';
import { cn } from '../../../../lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { ComposedDropdown, type ComposedDropdownContents } from '../../../molecules';
import { ArrowDownloadIcon } from '../../../../icons';

const templateVariants = cva(
  'h-34 rounded-md bg-alabaster-200 p-4 pb-0 relative overflow-hidden flex flex-col items-center transition-[background-color] duration-(--duration-slow)',
  {
    variants: {
      color: {
        periwinkle: 'group-hover:bg-periwinkle-200',
        melon: 'group-hover:bg-melon-200',
        lilac: 'group-hover:bg-lilac-200',
        sunset: 'group-hover:bg-sunset-200',
        blue: 'group-hover:bg-blue-200',
      },
      tone: {
        soft: '',
        vivid: '',
      },
    },
    compoundVariants: [
      { tone: 'soft', color: 'periwinkle', className: 'bg-roles-periwinkle-lavender-1' },
      { tone: 'soft', color: 'melon', className: 'bg-roles-melon-seashell-1' },
      { tone: 'soft', color: 'lilac', className: 'bg-roles-lilac-magnolia-1' },
      { tone: 'soft', color: 'sunset', className: 'bg-roles-sunset-lemon-1' },
      { tone: 'soft', color: 'blue', className: 'bg-roles-blue-azure-1' },
      { tone: 'vivid', color: 'periwinkle', className: 'bg-periwinkle-100' },
      { tone: 'vivid', color: 'melon', className: 'bg-melon-100' },
      { tone: 'vivid', color: 'lilac', className: 'bg-lilac-100' },
      { tone: 'vivid', color: 'sunset', className: 'bg-sunset-100' },
      { tone: 'vivid', color: 'blue', className: 'bg-blue-100' },
    ],
    defaultVariants: {
      tone: 'soft',
    },
  }
);

type Template = {
  name: string;
  thumbnailUrl: string;
  downloads: number;
  href: string;
};

export type TemplateCardProps = VariantProps<typeof templateVariants> & {
  template: Template;
  wrapperClassName?: string;
  dropdownItems?: ComposedDropdownContents;
  Image?: ElementType;
  color?: 'periwinkle' | 'melon' | 'lilac' | 'sunset' | 'blue';
  Link?: ElementType;
  docContainerClassName?: string;

  onClick?: ComponentProps<'li'>['onClick'];
  onClickUse?: ComponentProps<typeof Button>['onClick'];
};

export const TemplateCard = (props: TemplateCardProps) => {
  const {
    template,
    color,
    tone,
    wrapperClassName,
    dropdownItems,
    Image = 'img',
    Link = 'a',
    docContainerClassName,
    onClick,
    onClickUse,
  } = props;

  const [isOpenedMenu, setIsOpenedMenu] = useState(false);

  return (
    <li className={cn('group min-w-50', wrapperClassName)}>
      <Link
        href={template.href}
        className="mb-1.5 block text-inherit"
        onClick={
          onClick
            ? (e: { preventDefault: () => void }) => {
                e.preventDefault();
                onClick(e as unknown as Parameters<NonNullable<typeof onClick>>[0]);
              }
            : undefined
        }
      >
        <div className={cn('mb-2', templateVariants({ color, tone }), docContainerClassName)}>
          <div
            className={cn(
              'absolute top-2 left-2 z-1 flex w-full items-center justify-between gap-1 opacity-0 transition-opacity duration-(--duration-slow) group-hover:opacity-100',
              isOpenedMenu && 'opacity-100'
            )}
          >
            <Button size="xs" variant="ghost" onClick={onClickUse}>
              Use template
            </Button>

            {dropdownItems && (
              <ComposedDropdown {...dropdownItems} triggerSize="icon-xs" onOpenChange={setIsOpenedMenu} />
            )}
          </div>

          <div className="relative w-full">
            <div
              className={cn(
                'bg-white-1000 rounded-t-xs-2 absolute right-4 left-4 h-1 opacity-40 transition-transform duration-(--duration-slow) group-hover:translate-y-6',
                isOpenedMenu && 'translate-y-6'
              )}
            />
            <div
              className={cn(
                'bg-white-1000 rounded-t-xs-2 absolute right-2 left-2 h-1 opacity-70 transition-transform duration-(--duration-slow) group-hover:translate-y-7',
                isOpenedMenu && 'translate-y-7'
              )}
            />

            <Image
              src={template.thumbnailUrl}
              alt={template.name}
              width={168}
              height={232}
              className={cn(
                'rounded-xs-2 absolute z-0 h-auto w-full bg-surface-default transition-transform duration-(--duration-slow) group-hover:translate-y-8',
                isOpenedMenu && 'translate-y-8'
              )}
            />
          </div>
        </div>
        <span className="line-clamp-2 overflow-hidden text-sm font-medium">{template.name}</span>
      </Link>

      <div className="flex items-center gap-1">
        <ArrowDownloadIcon className="text-dark-400 size-3" />
        <span className="text-dark-400 text-xs">{template.downloads} downloads</span>
      </div>
    </li>
  );
};
