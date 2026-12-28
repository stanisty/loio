import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/components/atoms';
import { AdaptiveTooltip } from './adaptive-tooltip';

const meta: Meta<typeof AdaptiveTooltip> = {
  title: 'Components/Molecules/AdaptiveTooltip',
  component: AdaptiveTooltip,
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof AdaptiveTooltip>;

export const Basic: Story = {
  args: {
    content: 'Available on desktop hover and mobile tap.',
  },
  render: (args) => (
    <AdaptiveTooltip {...args}>
      <Button variant="outline">More info</Button>
    </AdaptiveTooltip>
  ),
};
