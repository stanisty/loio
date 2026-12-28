import type { Meta, StoryObj } from '@storybook/react-vite';

import { RadioButton } from '@/components';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/Atoms/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Basic: Story = {};

export const Checked: Story = {
  args: {
    checked: true,
    readOnly: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
