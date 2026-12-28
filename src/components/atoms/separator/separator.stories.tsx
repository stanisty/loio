import type { Meta, StoryObj } from '@storybook/react-vite';

import { Separator } from './separator';

const meta: Meta<typeof Separator> = {
  title: 'Components/Atoms/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'dark', 'black'],
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Basic: Story = {
  args: {
    variant: 'default',
    orientation: 'horizontal',
  },
  render: (args) => (
    <div className={args.orientation === 'vertical' ? 'flex h-16 items-stretch gap-4' : 'w-72'}>
      {args.orientation === 'vertical' && <span className="text-sm text-dark-700">Left</span>}
      <Separator {...args} />
      {args.orientation === 'vertical' && <span className="text-sm text-dark-700">Right</span>}
    </div>
  ),
};
