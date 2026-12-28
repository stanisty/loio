import type { Meta, StoryObj } from '@storybook/react-vite';

import { AmountBadge } from './amount-badge';

const meta: Meta<typeof AmountBadge> = {
  title: 'Components/Molecules/AmountBadge',
  component: AmountBadge,
  tags: ['autodocs'],
  argTypes: {
    amount: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof AmountBadge>;

export const Basic: Story = {
  args: {
    amount: 3,
  },
};

export const Overflow: Story = {
  args: {
    amount: 150,
  },
};
