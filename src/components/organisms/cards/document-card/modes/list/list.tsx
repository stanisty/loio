'use client';

import type { Props } from '../../types';
import { useCallback, useState, type MouseEventHandler } from 'react';
import { LoaderFeathersIcon } from '@/icons/loader-feathers';
import { cn } from '@/lib/utils';
import { formatUpdatedAt } from '@/utils';
import { ComposedDropdown } from '@/components/molecules';
import { Button, Loader, Badge, Highlight } from '@/components/atoms';
import { useNow } from '@/hooks';

type OmittedProps = Omit<Props, 'mode'>;

export const List = (props: OmittedProps) => {
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const [isOpenedMainButtonMenu, setIsOpenedMainButtonMenu] = useState(false);

  const [isLoadingMainButton, setIsLoadingMainButton] = useState(false);
  const [isLoadingSecondaryButton, setIsLoadingSecondaryButton] = useState(false);

  const now = useNow();

  const {
    document,
    isFirst,
    isLast,
    Image = 'img',
    onClick,
    uploading,
    secondaryButtonOnClickView,
    secondaryButtonContent,
    mainButtonContent,
    badge,
    mainButtonDropdownContents,
    contextMenuContents,
    mainButtonClick,
    mainButtonListVariant = 'dark',
    search,
    wrapperClassName,
    processingLabel,
  } = props;

  const isOpened = isOpenedMainButtonMenu || isOpenedMenu;

  const onSecondaryClick: MouseEventHandler<HTMLButtonElement> = useCallback(
    (e) => {
      e.stopPropagation();

      try {
        setIsLoadingSecondaryButton(true);
        secondaryButtonOnClickView?.();
      } catch (e) {
        console.log('Error secondary button click', e);
      } finally {
        setIsLoadingSecondaryButton(false);
      }
    },
    [secondaryButtonOnClickView]
  );

  const onMainButtonClick: MouseEventHandler<HTMLButtonElement> = useCallback(
    (e) => {
      e.stopPropagation();

      try {
        setIsLoadingMainButton(true);
        mainButtonClick?.();
      } catch (e) {
        console.log('Error secondary button click', e);
      } finally {
        setIsLoadingMainButton(false);
      }
    },
    [mainButtonClick]
  );

  return (
    <li
      className={cn(
        'relative',
        'hover:bg-grey-100 border-grey-600 max-md:border-grey-600 flex h-16 gap-4 border border-t-transparent bg-surface-default px-4 py-3 transition-[background-color] duration-(--duration-slow) max-md:items-center max-md:gap-2 max-md:rounded-lg max-md:border max-md:pr-1',
        isFirst ? 'border-grey-600 rounded-t-lg border-t' : 'border-t-0',
        isLast && 'rounded-b-lg',
        isOpened && 'bg-grey-100',
        !uploading && 'cursor-pointer',
        !uploading && !processingLabel && 'group',
        processingLabel && 'bg-grey-200 hover:bg-grey-200 relative max-md:pr-2.75',
        wrapperClassName
      )}
    >
      {(processingLabel || onClick) && (
        <button
          type="button"
          aria-label={processingLabel ? `${document.name}, ${processingLabel.toLowerCase()}` : document.name}
          onClick={() => onClick?.()}
          className="focus-visible:ring-focus-ring absolute inset-0 z-3 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-[3px]"
        />
      )}
      <div className="flex min-w-60 flex-1 items-center justify-center gap-4 max-md:min-w-0 max-md:gap-3">
        {!uploading ? (
          <div className="max-md:border-grey-500 max-md:rounded-xs-2 relative h-10 w-7.5 overflow-hidden bg-surface-default max-md:h-10 max-md:w-10 max-md:border">
            <Image src={document.thumbnailUrl} alt={document.name} fill className="rounded-xs-2 object-cover" />
          </div>
        ) : (
          <div
            className={cn(
              'flex h-10 w-7.5 items-center justify-center gap-1 rounded-lg bg-surface-default transition-transform duration-(--duration-slow) group-hover:translate-y-10 max-md:w-10',
              isOpened && 'translate-y-10'
            )}
          >
            <Loader />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h4 className="truncate overflow-hidden text-sm font-medium whitespace-nowrap">
            <Highlight search={search ?? ''}>{document.name}</Highlight>
          </h4>
          <div className={cn('mt-1 flex items-center gap-1')}>
            <p className="text-dark-300 text-xs font-normal">{formatUpdatedAt(document.updatedAt, now)}</p>
            {!!badge && (
              <span className="hidden max-md:block">
                <Badge {...badge} />
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex w-20 items-center max-md:hidden">{!!badge && <Badge {...badge} />}</div>

      <div className="flex flex-auto items-center justify-end gap-2 max-lg:flex-none">
        {processingLabel && (
          <span className="border-grey-600 rounded-xs-2 text-1.5xs text-dark-600 font-regular flex items-center gap-1 border bg-surface-default p-[7px] leading-3 whitespace-nowrap">
            <LoaderFeathersIcon className="text-dark-800 size-4 animate-[spin_1s_steps(8)_infinite]" />
            {processingLabel}
          </span>
        )}

        {!uploading && !processingLabel && (
          <div
            className={cn(
              'flex w-26.25 flex-1 items-center justify-end gap-2 opacity-0 transition-[opacity] duration-(--duration-slow) group-hover:opacity-100 max-md:hidden',
              isOpened && 'opacity-100'
            )}
          >
            {!!mainButtonContent && mainButtonDropdownContents ? (
              <ComposedDropdown
                {...mainButtonDropdownContents}
                onOpenChange={setIsOpenedMainButtonMenu}
                triggerSize="sm"
                triggerVariant={mainButtonListVariant}
                renderTrigger={() => mainButtonContent}
                triggerButtonClassName="min-w-26.25"
                componentProps={{
                  desktop: {
                    content: {
                      className: 'w-56',
                    },
                  },
                }}
              />
            ) : (
              mainButtonClick && (
                <Button
                  variant={mainButtonListVariant}
                  size="sm"
                  onClick={onMainButtonClick}
                  loading={isLoadingMainButton}
                >
                  {mainButtonContent}
                </Button>
              )
            )}

            {!!secondaryButtonContent && (
              <Button
                className="min-w-26.25"
                variant="outline"
                size="sm"
                onClick={onSecondaryClick}
                loading={isLoadingSecondaryButton}
              >
                {secondaryButtonContent}
              </Button>
            )}
          </div>
        )}

        {!!contextMenuContents && !processingLabel && (
          <ComposedDropdown
            {...contextMenuContents}
            triggerButtonClassName={cn(
              'border-1 shadow-none group-hover:border-grey-600 border-transparent max-md:size-9',
              isOpened && 'border-grey-600'
            )}
            triggerSize="icon-sm"
            hasSheetHeader={false}
            onOpenChange={setIsOpenedMenu}
            componentProps={{
              desktop: {
                content: {
                  align: 'end',
                  sideOffset: 4,
                  className: 'w-56',
                },
              },
            }}
          />
        )}
      </div>
    </li>
  );
};
