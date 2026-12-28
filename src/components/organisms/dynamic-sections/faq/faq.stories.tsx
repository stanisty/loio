import type { Meta, StoryObj } from '@storybook/react-vite';

import { Faq } from './faq';

const items = [
  {
    id: 1,
    question: 'Can I edit a PDF online?',
    answer: 'Yes. Upload a file and update text, images, and pages in the browser.',
  },
  {
    id: 2,
    question: 'Are eSignatures legally binding?',
    answer: 'Loio eSignatures follow ESIGN, UETA, and eIDAS requirements.',
  },
  {
    id: 3,
    question: 'Can I cancel during the trial?',
    answer: 'Yes. Cancel before day 14 and you will not be charged.',
  },
];

const meta: Meta<typeof Faq> = {
  title: 'Components/Organisms/Dynamic Sections/Faq',
  component: Faq,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['list', 'accordion'],
    },
    titleVariant: {
      control: 'select',
      options: ['line', 'centered'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Faq>;

export const Basic: Story = {
  args: {
    items,
    variant: 'list',
    titleVariant: 'line',
  },
};

export const Accordion: Story = {
  args: {
    items,
    variant: 'accordion',
    titleVariant: 'centered',
  },
};
