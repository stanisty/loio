import type { ComponentProps } from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils.ts';

export const TooltipContent = (
  props: ComponentProps<typeof TooltipPrimitive.Content> & {
    hasArrow?: boolean;
    portalProps?: ComponentProps<typeof TooltipPrimitive.Portal>;
  }
) => {
  const { className, children, sideOffset = 10, hasArrow = true, portalProps, ...rest } = props;

  return (
    <TooltipPrimitive.Portal {...portalProps}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          'font-main text-xs bg-dark-700 text-content-inverse animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-balance',
          className
        )}
        {...rest}
      >
        {children}
        {hasArrow && (
          <TooltipPrimitive.Arrow className="bg-dark-700 fill-dark-700 z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
};
