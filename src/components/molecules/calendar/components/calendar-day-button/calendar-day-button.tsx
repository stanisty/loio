import { DayButton, getDefaultClassNames } from 'react-day-picker';
import { type ComponentProps, useRef, useEffect } from 'react';
import { Button } from '@/components/atoms';
import { cn } from '@/lib/utils.ts';

export const CalendarDayButton = (props: ComponentProps<typeof DayButton>) => {
  const { className, day, modifiers, ...rest } = props;

  const defaultClassNames = getDefaultClassNames();

  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-outside={modifiers.outside}
      className={cn(
        defaultClassNames.day,
        'size-8 text-dark-800 w-full aspect-square min-w-[--cell-size] rounded-md text-sm font-normal leading-none hover:bg-grey-400 transition-colors',
        'data-[selected-single=true]:bg-dark-800 data-[selected-single=true]:text-content-inverse',
        'data-[outside=true]:text-dark-400 data-[outside=true]:opacity-50',
        'data-[selected-single=true]:data-[outside=true]:bg-grey-400',
        'data-[selected-single=true]:data-[outside=true]:text-dark-800',
        className
      )}
      {...rest}
    />
  );
};
