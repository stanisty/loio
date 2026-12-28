import type { Meta, StoryObj } from '@storybook/react-vite';

import { Comparison } from './comparison';

const meta: Meta<typeof Comparison> = {
  title: 'Components/Organisms/Dynamic Sections/Comparison',
  component: Comparison,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Comparison>;

export const Basic: Story = {
  args: {},
};
