import { cn } from '@/lib/utils';
import { Button } from '@/components/atoms/button';
import { BaseCheckIcon, BaseCloseIcon } from '@/icons';

export type ChecklistRow = {
  icon: 'check' | 'cross';
  text: string;
  points?: string[];
};

export type ChecklistColumn = {
  label: string;
  highlighted?: boolean;
  rows: ChecklistRow[];
  cta?: { label: string; onClick?: () => void };
};

export type ChecklistProps = {
  columns: ChecklistColumn[];
};

const Divider = () => <div className="bg-black-30 h-px w-full" />;

const RowIcon = ({ icon }: { icon: ChecklistRow['icon'] }) => (
  <div
    className={cn(
      'flex size-4 shrink-0 items-center justify-center rounded-full',
      icon === 'check' ? 'bg-signed-text' : 'bg-black-160'
    )}
  >
    {icon === 'check' ? (
      <BaseCheckIcon className="size-2 stroke-current stroke-[1.4] text-content-inverse [stroke-linejoin:round]" />
    ) : (
      <BaseCloseIcon className="size-2 stroke-current stroke-[1.9] text-content-inverse [stroke-linejoin:round]" />
    )}
  </div>
);

const Row = ({ row, showDivider }: { row: ChecklistRow; showDivider: boolean }) => (
  <>
    <div className="flex w-full flex-col gap-3 px-10 max-md:px-6 max-sm:px-5">
      <div className="flex items-center gap-3">
        <RowIcon icon={row.icon} />
        <p className="text-dark-700 text-sm font-medium">{row.text}</p>
      </div>
      {row.points && row.points.length > 0 && (
        <div className="flex flex-col gap-2">
          {row.points.map((point, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="flex size-4 shrink-0 items-center justify-center">
                <span className="bg-black-120 size-2.5 rotate-45 rounded-[2px]" />
              </div>
              <p className="font-regular text-black-600 text-sm">{point}</p>
            </div>
          ))}
        </div>
      )}
    </div>
    {showDivider && <Divider />}
  </>
);

export const Checklist = ({ columns }: ChecklistProps) => (
  <div className="flex w-full items-start max-sm:flex-col max-sm:items-stretch max-sm:gap-6">
    {columns.map((column, columnIndex) => (
      <div
        key={columnIndex}
        className={cn(
          'rounded-2lg max-sm:border-black-50 flex flex-1 flex-col items-center gap-6 py-8 max-md:py-6 max-sm:flex-none max-sm:gap-5 max-sm:border',
          column.highlighted && 'bg-paper-100 max-sm:border-none'
        )}
      >
        <p className="text-dark-700 w-full px-10 text-center text-base font-semibold max-md:px-6 max-sm:px-5">
          {column.label}
        </p>
        <Divider />
        {column.rows.map((row, rowIndex) => (
          <Row key={rowIndex} row={row} showDivider={rowIndex !== column.rows.length - 1 || Boolean(column.cta)} />
        ))}
        {column.cta && (
          <div className="w-full max-w-110 px-10 max-md:px-6 max-sm:px-5">
            <Button variant="default" className="h-13 w-full text-base font-semibold" onClick={column.cta.onClick}>
              {column.cta.label}
            </Button>
          </div>
        )}
      </div>
    ))}
  </div>
);
