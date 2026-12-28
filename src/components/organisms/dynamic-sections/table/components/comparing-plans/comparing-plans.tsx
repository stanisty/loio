import { Fragment, type ReactNode } from 'react';

import { Button } from '@/components/atoms/button';
import { Logo } from '@/components/atoms/logo';
import { AdaptiveTooltip } from '@/components/molecules/adaptive-tooltip';
import { BaseInfoIcon, CheckIcon, MinusIcon } from '@/icons';

export type TableCellValue = 'check' | 'minus' | { value: string; caption?: string };

export type TableRow = {
  label: string;
  tooltip?: ReactNode;
};

export type TableColumn = {
  header?: string;
  headerLogo?: boolean;
  highlighted?: boolean;
  values: TableCellValue[];
  cta?: { label: string; onClick?: () => void };
};

export type ComparingPlansProps = {
  rows: TableRow[];
  columns: TableColumn[];
};

const CellValue = ({ value }: { value: TableCellValue }) => {
  if (value === 'check') return <CheckIcon className="text-dark-700 my-0.75 size-3.5" />;
  if (value === 'minus') return <MinusIcon className="text-dark-100 my-0.75 size-3.5" />;

  return (
    <div className="flex flex-col items-center gap-0.5">
      <p className="text-dark-700 text-sm font-medium">{value.value}</p>
      {value.caption && <p className="font-regular text-dark-400 text-xs">{value.caption}</p>}
    </div>
  );
};

export const ComparingPlans = ({ rows, columns }: ComparingPlansProps) => (
  <div
    className="max-xs:px-5 scrollbar-hide max-xs:-mx-5 relative grid max-sm:-mx-10 max-sm:overflow-x-auto max-sm:px-10 max-sm:[--label-col-w:200px] max-sm:[--plan-col-w:240px]"
    style={{
      gridTemplateColumns: `minmax(var(--label-col-w,0),1fr) repeat(${columns.length}, minmax(var(--plan-col-w,0),1fr))`,
    }}
  >
    {columns.map(
      (column, columnIndex) =>
        column.highlighted && (
          <div
            key={`bg-${columnIndex}`}
            aria-hidden
            className="rounded-2lg bg-paper-100 absolute inset-0 -z-10"
            style={{ gridColumn: `${columnIndex + 2} / span 1`, gridRow: `1 / ${rows.length + 3}` }}
          />
        )
    )}

    <div className="border-black-30 border-b" />
    {columns.map((column, columnIndex) => (
      <div
        key={columnIndex}
        className="text-dark-700 border-black-30 flex items-center justify-center border-b px-5 py-10 text-base font-semibold"
      >
        {column.headerLogo ? <Logo /> : column.header}
      </div>
    ))}

    {rows.map((row, rowIndex) => (
      <Fragment key={rowIndex}>
        <div className="border-black-30 text-dark-700 flex items-center gap-1.5 border-b pr-5 text-sm font-medium">
          {row.label}
          {row.tooltip && (
            <AdaptiveTooltip
              content={row.tooltip}
              tooltip={{
                content: {
                  side: 'right',
                  sideOffset: 0,
                },
              }}
              popover={{
                content: {
                  side: 'right',
                  sideOffset: 0,
                },
              }}
            >
              <span className="size-4 shrink-0">
                <BaseInfoIcon className="text-dark-100 size-4" />
              </span>
            </AdaptiveTooltip>
          )}
        </div>
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="border-black-30 flex items-center justify-center border-b px-5 py-6">
            <CellValue value={column.values[rowIndex]} />
          </div>
        ))}
      </Fragment>
    ))}

    <div />
    {columns.map((column, columnIndex) => (
      <div key={columnIndex} className="flex items-center justify-center px-10 pt-6 pb-10">
        {column.cta && (
          <Button
            variant="default"
            className="h-13 w-full max-w-110 text-base font-semibold max-md:h-12"
            onClick={column.cta.onClick}
          >
            {column.cta.label}
          </Button>
        )}
      </div>
    ))}
  </div>
);
