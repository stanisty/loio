import type { Meta, StoryObj } from '@storybook/react-vite';

import { Promo } from './promo';

const meta: Meta<typeof Promo> = {
  title: 'Components/Organisms/Dynamic Sections/Promo',
  component: Promo,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    buttonText: { control: 'text' },
    buttonCaption: { control: 'text' },
    templatesCount: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Promo>;

export const Basic: Story = {
  args: {
    templatesCount: 2500,
    abbreviateNumber: (value) => String(value),
    onClick: () => undefined,
  },
};
