import { Popover, PopoverContent, PopoverTrigger, Tooltip, TooltipContent, TooltipTrigger } from '@/components/atoms';
import { cn } from '@/lib/utils';
import type { ComponentProps, PropsWithChildren, ReactNode } from 'react';

interface Props extends PropsWithChildren {
  tooltip?: Partial<{
    root: ComponentProps<typeof Tooltip>;
    content: ComponentProps<typeof TooltipContent>;
    trigger: ComponentProps<typeof TooltipTrigger>;
  }>;
  popover?: Partial<{
    root: ComponentProps<typeof Popover>;
    content: ComponentProps<typeof PopoverContent>;
    trigger: ComponentProps<typeof PopoverTrigger>;
  }>;
  content: ReactNode | string;
}

export const AdaptiveTooltip = ({
  content,
  tooltip = { content: {}, root: {}, trigger: {} },
  children,
  popover = {
    content: {},
    root: {},
    trigger: {},
  },
}: Props) => {
  return (
    <>
      <Tooltip {...tooltip.root}>
        {children && (
          <TooltipTrigger {...tooltip.trigger} className={cn(tooltip.trigger?.className, 'max-md:hidden')}>
            {children}
          </TooltipTrigger>
        )}
        <TooltipContent {...tooltip.content} className={cn(tooltip.content?.className, 'max-md:hidden')}>
          {content}
        </TooltipContent>
      </Tooltip>

      <Popover {...popover.root}>
        {children && (
          <PopoverTrigger asChild {...popover.trigger} className="hidden max-md:block">
            {children}
          </PopoverTrigger>
        )}
        <PopoverContent
          {...popover.content}
          className={cn(
            'font-main bg-dark-700 z-50 hidden w-fit rounded-md px-3 py-1.5 text-xs text-balance text-content-inverse max-md:block',
            popover.content?.className
          )}
        >
          {content}
        </PopoverContent>
      </Popover>
    </>
  );
};
