import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/components/atoms';
import { Hero } from './hero';

const meta: Meta<typeof Hero> = {
  title: 'Components/Organisms/Dynamic Sections/Hero',
  component: Hero,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['long', 'short', 'none'],
    },
    color: {
      control: 'select',
      options: ['blue', 'periwinkle', 'emerald'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Basic: Story = {
  args: {
    variant: 'none',
    color: 'blue',
    title: 'Edit, sign, and share documents',
    description: 'One workspace for PDFs, templates, and eSignatures.',
    imgDesktopSrc: '/placeholders/hero.png',
    imgTabletSrc: '/placeholders/hero.png',
    imgMobileSrc: '/placeholders/hero.png',
    children: (
      <div className="flex justify-center">
        <Button>Get started</Button>
      </div>
    ),
  },
};
