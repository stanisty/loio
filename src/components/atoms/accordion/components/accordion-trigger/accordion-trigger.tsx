import * as AccordionPrimitive from '@radix-ui/react-accordion';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils.ts';
import { ChevronMIcon } from '@/icons';

type Props = ComponentProps<typeof AccordionPrimitive.Trigger> & {
  iconClassName?: string;
  iconConfig?: {
    opened: ReactNode;
    closed: ReactNode;
    behavior: 'rotate' | 'fade';
  };
};

export const AccordionTrigger = (props: Props) => {
  const { className, children, iconClassName, iconConfig, ...rest } = props;

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group/accordion-trigger focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50',
          !iconConfig && '[&[data-state=open]>svg]:rotate-180',
          'text-sm font-medium',
          className
        )}
        {...rest}
      >
        {children}

        {iconConfig ? (
          <span className="text-dark-400 pointer-events-none relative inline-flex size-4 shrink-0 translate-y-0.5 items-center justify-center">
            <span
              data-slot="accordion-trigger-icon-opened"
              className={cn(
                'absolute inset-0 inline-flex items-center justify-center transition-all duration-200',
                iconConfig.behavior === 'fade'
                  ? 'scale-95 opacity-0 group-data-[state=open]/accordion-trigger:scale-100 group-data-[state=open]/accordion-trigger:opacity-100'
                  : 'rotate-90 opacity-0 group-data-[state=open]/accordion-trigger:rotate-0 group-data-[state=open]/accordion-trigger:opacity-100',
                iconClassName
              )}
            >
              {iconConfig.opened}
            </span>
            <span
              data-slot="accordion-trigger-icon-closed"
              className={cn(
                'absolute inset-0 inline-flex items-center justify-center transition-all duration-200',
                iconConfig.behavior === 'fade'
                  ? 'scale-100 opacity-100 group-data-[state=open]/accordion-trigger:scale-95 group-data-[state=open]/accordion-trigger:opacity-0'
                  : 'rotate-0 opacity-100 group-data-[state=open]/accordion-trigger:-rotate-90 group-data-[state=open]/accordion-trigger:opacity-0',
                iconClassName
              )}
            >
              {iconConfig.closed}
            </span>
          </span>
        ) : (
          <ChevronMIcon
            data-slot="accordion-trigger-icon"
            className={cn(
              'text-dark-400 pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200',
              iconClassName
            )}
          />
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
};
