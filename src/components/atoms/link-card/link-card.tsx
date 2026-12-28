import { ChevronMIcon } from '@/icons';
import { cn } from '@/lib/utils';
import { memo, type ElementType, type ReactNode } from 'react';
import { Highlight } from '../highlight';

type Props = {
  title: string;
  description?: string;
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  Wrapper?: ElementType;
  icon?: ReactNode;
  isRegularTitleWeight?: boolean;
  hasNotChevron?: boolean;
  titleClassName?: string;
  search?: string;
};

export const LinkCard = memo((props: Props) => {
  const {
    description,
    title,
    href,
    target,
    rel,
    onClick,
    Wrapper = 'a',
    icon,
    isRegularTitleWeight,
    hasNotChevron,
    titleClassName,
    search
  } = props;

  return (
    <li className="contents">
      <Wrapper
        href={href}
        target={target}
        rel={rel}
        className="text-dark-400 hover:text-dark-800 cursor-pointer py-2 px-3 max-md:px-0 flex gap-2 items-center justify-between hover:bg-grey-300 transition-[background-color] rounded-md group/link-card"
        onClick={onClick}
      >
        <div className="flex flex-col gap-1 max-w-[calc(100%-16px)]">
          <div className="flex gap-2 items-center">
            {icon}
            <span
              className={cn(
                'text-dark-800 text-sm truncate',
                isRegularTitleWeight ? 'font-regular' : 'font-medium',
                titleClassName
              )}
            >
              <Highlight variant='bold' search={search}>{title}</Highlight>
            </span>
          </div>
          {!!description && <p className="text-dark-400 font-normal text-xs">{description}</p>}
        </div>
        {!hasNotChevron && (
          <div className="size-4 -rotate-90 opacity-0 group-hover/link-card:opacity-100 transition-[opacity]">
            <ChevronMIcon />
          </div>
        )}
      </Wrapper>
    </li>
  );
});
