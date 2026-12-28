import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavigationBar } from './navigation-bar';

const meta: Meta<typeof NavigationBar> = {
  title: 'Components/Molecules/NavigationBar',
  component: NavigationBar,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof NavigationBar>;

export const Basic: Story = {
  args: {
    title: "Templates"
  },
};
