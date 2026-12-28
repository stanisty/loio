import type { Meta, StoryObj } from '@storybook/react-vite';

import { Slider } from './slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Atoms/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Basic: Story = {
  args: {
    defaultValue: [40],
    min: 0,
    max: 100,
    step: 1,
  },
  render: (args) => (
    <div className="w-72">
      <Slider {...args} />
    </div>
  ),
};
