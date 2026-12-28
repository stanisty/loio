'use client';

import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div data-slot="table-container" className={cn('group relative w-full overflow-hidden overflow-x-auto rounded-sm')}>
      <table data-slot="table" className={cn('w-full caption-bottom text-sm', className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        'border-grey-400 [&_tr]:border-b [&_tr:first-child>th:first-child]:rounded-tl-sm [&_tr:first-child>th:last-child]:rounded-tr-sm',
        className
      )}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        'border-grey-400 [&_tr:last-child]:border-0 [&:not(:has(+tfoot))_tr:last-child>td:first-child]:rounded-bl-sm [&:not(:has(+tfoot))_tr:last-child>td:last-child]:rounded-br-sm [&:not(:has(+tfoot))_tr:last-child>th:first-child]:rounded-bl-sm [&:not(:has(+tfoot))_tr:last-child>th:last-child]:rounded-br-sm',
        className
      )}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'border-grey-400 border-t font-medium [&_tr:last-child>td:first-child]:rounded-bl-sm [&_tr:last-child>td:last-child]:rounded-br-sm [&_tr:last-child>th:first-child]:rounded-bl-sm [&_tr:last-child>th:last-child]:rounded-br-sm [&>tr]:last:border-b-0',
        className
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return (
    <tr data-slot="table-row" className={cn('border-grey-400 border-b transition-colors', className)} {...props} />
  );
}

function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'text-dark-300 font-regular h-10 px-4.5 py-3 text-left align-middle text-sm whitespace-nowrap first:pl-0 last:pr-0 [&:has([role=checkbox])]:pr-0',
        className
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'px-4.5 py-3 align-middle whitespace-nowrap first:pl-0 last:pr-0 [&:has([role=checkbox])]:pr-0',
        className
      )}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: ComponentProps<'caption'>) {
  return <caption data-slot="table-caption" className={cn('text-dark-300 mt-4 text-sm', className)} {...props} />;
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
