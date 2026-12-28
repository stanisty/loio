'use client';

import { Badge, Button, Highlight, Loader } from '../../../../../atoms';
import { ComposedDropdown } from '../../../../../molecules';
import { cn } from '@/lib/utils';
import { type Props } from '../../types';
import { useCallback, useState, type MouseEventHandler } from 'react';
import { LoaderFeathersIcon } from '@/icons/loader-feathers';
import { formatUpdatedAt } from '@/utils';
import { useNow } from '@/hooks';

type OmittedProps = Omit<Props, 'mode'>;

export const Grid = (props: OmittedProps) => {
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const [isOpenedMainButtonMenu, setIsOpenedMainButtonMenu] = useState(false);

  const [isLoadingMainButton, setIsLoadingMainButton] = useState(false);

  const now = useNow();

  const {
    document,
    contextMenuContents,
    mainButtonContent,
    Image = 'img',
    onClick,
    uploading,
    badge,
    mainButtonDropdownContents,
    mainButtonClick,
    search,
    wrapperClassName,
    processingLabel,
  } = props;

  const isOpened = isOpenedMenu || isOpenedMainButtonMenu;

  const onMainButtonClick: MouseEventHandler<HTMLButtonElement> = useCallback(
    (e) => {
      e.stopPropagation();

      try {
        setIsLoadingMainButton(true);
        mainButtonClick?.();
      } catch (e) {
        console.log('Error main button click', e);
      } finally {
        setIsLoadingMainButton(false);
      }
    },
    [mainButtonClick]
  );

  return (
    <li
      className={cn(
        'relative min-w-50',
        !uploading && 'cursor-pointer',
        !uploading && !processingLabel && 'group',
        wrapperClassName
      )}
    >
      {(processingLabel || onClick) && (
        <button
          type="button"
          aria-label={processingLabel ? `${document.name}, ${processingLabel.toLowerCase()}` : document.name}
          onClick={() => onClick?.()}
          className="focus-visible:ring-focus-ring absolute inset-0 z-3 cursor-pointer rounded-md outline-none focus-visible:ring-[3px]"
        />
      )}
      <div className="bg-alabaster-100 group-hover:bg-alabaster-200 relative flex h-34 flex-col items-center overflow-hidden rounded-md p-2 transition-[background-color]">
        <div
          className={cn(
            'relative z-1 flex w-full justify-between gap-1 opacity-0 transition-opacity duration-(--duration-slow) group-hover:opacity-100',
            isOpened && 'opacity-100',
            processingLabel && 'hidden'
          )}
        >
          {mainButtonContent && mainButtonDropdownContents ? (
            <ComposedDropdown
              {...mainButtonDropdownContents}
              onOpenChange={setIsOpenedMainButtonMenu}
              triggerSize="xs"
              triggerVariant="ghost"
              renderTrigger={() => mainButtonContent}
              triggerButtonClassName="w-15.25"
              componentProps={{
                desktop: {
                  content: {
                    align: 'start',
                    side: 'bottom',
                    sideOffset: 4,
                    className: 'w-56',
                  },
                },
              }}
            />
          ) : mainButtonClick ? (
            <Button size="xs" variant="ghost" onClick={onMainButtonClick} loading={isLoadingMainButton}>
              {mainButtonContent}
            </Button>
          ) : (
            <div />
          )}

          {!!contextMenuContents && (
            <ComposedDropdown
              {...contextMenuContents}
              hasSheetHeader={false}
              triggerButtonClassName="border border-grey-500"
              triggerSize="icon-xs"
              onOpenChange={setIsOpenedMenu}
              componentProps={{
                desktop: {
                  content: {
                    align: 'start',
                    side: 'bottom',
                    sideOffset: 4,
                    className: 'w-56',
                  },
                },
              }}
            />
          )}
        </div>

        <div className="absolute top-4 bottom-0 m-auto w-full px-2">
          <div
            className={cn(
              'bg-white-200 rounded-t-xs-2 absolute inset-x-8 h-2 transition-transform duration-(--duration-slow) group-hover:translate-y-6',
              isOpened && 'translate-y-6'
            )}
          />
          <div
            className={cn(
              'bg-white-100 rounded-t-xs-2 absolute inset-x-6 h-2 transition-transform duration-(--duration-slow) group-hover:translate-y-7',
              isOpened && 'translate-y-7'
            )}
          />
          {!uploading ? (
            <div
              className={cn(
                'rounded-xs-2 absolute inset-x-4 z-0 h-34 bg-surface-default transition-transform duration-(--duration-slow) group-hover:translate-y-8',
                isOpened && 'translate-y-8'
              )}
            >
              <Image
                src={document.thumbnailUrl}
                alt={document.name}
                fill
                className="rounded-xs-2 object-cover object-top"
              />
            </div>
          ) : (
            <div
              className={cn(
                'rounded-xs-2 absolute inset-x-4 z-0 flex h-34 items-center justify-center gap-1 bg-surface-default transition-transform duration-(--duration-slow) group-hover:translate-y-8',
                isOpened && 'translate-y-8'
              )}
            >
              <Loader />
              <span className="text-dark-600 text-xs">Uploading...</span>
            </div>
          )}
        </div>

        {processingLabel && (
          <div className="bg-black-80 rounded-2lg absolute inset-0 z-2 flex items-center justify-center">
            <span className="border-grey-600 rounded-xs-2 text-1.5xs text-dark-600 font-regular flex flex-col items-center gap-1 border bg-surface-default p-[7px] leading-3">
              <LoaderFeathersIcon className="text-dark-800 size-4 animate-[spin_1s_steps(8)_infinite]" />
              {processingLabel}
            </span>
          </div>
        )}
      </div>
      <div className="mt-2">
        <h4 className="line-clamp-2 text-sm font-medium">
          <Highlight search={search ?? ''}>{document.name}</Highlight>
        </h4>
        <div className="mt-1.5 flex justify-between gap-1.5">
          <span className="text-dark-300 flex-1 text-xs">{formatUpdatedAt(document.updatedAt, now)}</span>

          {badge && <Badge className="max-h-4" {...badge} />}
        </div>
      </div>
    </li>
  );
};
