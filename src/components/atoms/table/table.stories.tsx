import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowDownloadIcon } from '@/icons';
import { Button } from '../button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './table';

const BILLING_ROWS = [
  {
    date: 'October 6th, 2025',
    purchaseDetails: 'Plus plan renewal',
    card: '**** **** **** 0505',
    amount: '$119,4',
  },
  {
    date: 'September 26th, 2025',
    purchaseDetails: 'One-time purchase',
    card: '**** **** **** 0505',
    amount: '$39,95',
  },
  {
    date: 'May 27th, 2025',
    purchaseDetails: 'Plus plan started',
    card: '**** **** **** 0505',
    amount: '$119,4',
  },
  {
    date: 'April 22th, 2025',
    purchaseDetails: 'Free trial started',
    card: '**** **** **** 0505',
    amount: '$119,4',
  },
] as const;

const meta: Meta<typeof Table> = {
  title: 'Components/Atoms/Table',
  component: Table,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Basic: Story = {
  render: () => (
    <div className="p-12">
      <Table>
        <TableCaption>Billing history and receipts.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Purchase details</TableHead>
            <TableHead>Card</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="w-28">Receipt</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {BILLING_ROWS.map((row) => (
            <TableRow key={`${row.date}-${row.purchaseDetails}`}>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.purchaseDetails}</TableCell>
              <TableCell>{row.card}</TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
              <TableCell>
                <Button className="w-28" size="sm" variant="outline">
                  <ArrowDownloadIcon className="size-4" />
                  Download
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};
