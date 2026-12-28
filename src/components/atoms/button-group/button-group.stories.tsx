import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { ButtonGroup, ButtonGroupSeparator } from './button-group';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/Atoms/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Basic: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Day</Button>
      <ButtonGroupSeparator variant="default" />
      <Button variant="outline">Week</Button>
      <ButtonGroupSeparator variant="default" />
      <Button variant="outline">Month</Button>
    </ButtonGroup>
  ),
};
