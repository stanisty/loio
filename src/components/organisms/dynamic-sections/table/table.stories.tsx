import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionTable } from './table';

const meta: Meta<typeof SectionTable> = {
  title: 'Components/Organisms/Dynamic Sections/Table',
  component: SectionTable,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SectionTable>;

export const ComparingPlans: Story = {
  args: {
    title: 'Compare plans',
    subtitle: 'Choose the workflow that fits your team.',
    variant: 'comparing-plans',
    rows: [
      { label: 'PDF editing' },
      { label: 'eSignatures', tooltip: 'Send documents to multiple signers.' },
      { label: 'Templates' },
    ],
    columns: [
      {
        header: 'Free',
        values: ['check', 'minus', 'minus'],
        cta: { label: 'Start free' },
      },
      {
        headerLogo: true,
        highlighted: true,
        values: ['check', 'check', 'check'],
        cta: { label: 'Start trial' },
      },
    ],
  },
};

export const Checklist: Story = {
  args: {
    title: 'What you can do',
    subtitle: 'A short checklist of the core workflow.',
    variant: 'checklist',
    columns: [
      {
        label: 'With Loio',
        highlighted: true,
        rows: [
          { icon: 'check', text: 'Edit PDFs in the browser' },
          { icon: 'check', text: 'Collect eSignatures' },
        ],
        cta: { label: 'Try Loio' },
      },
      {
        label: 'Without Loio',
        rows: [
          { icon: 'cross', text: 'Print, scan, and resend' },
          { icon: 'cross', text: 'Chase signers by email' },
        ],
      },
    ],
  },
};
