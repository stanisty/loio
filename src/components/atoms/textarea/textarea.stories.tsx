import type { Meta, StoryObj } from '@storybook/react-vite';

import { Textarea } from './textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['default', 'grey'],
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Basic: Story = {
  args: {
    label: 'Notes',
    placeholder: 'Add a short note',
    color: 'default',
    rows: 4,
  },
  render: (args) => (
    <div className="w-80">
      <Textarea {...args} />
    </div>
  ),
};

export const WithError: Story = {
  args: {
    label: 'Notes',
    placeholder: 'Add a short note',
    error: 'This field is required',
    rows: 4,
  },
  render: (args) => (
    <div className="w-80">
      <Textarea {...args} />
    </div>
  ),
};
