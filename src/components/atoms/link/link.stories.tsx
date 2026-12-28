import type { Meta, StoryObj } from '@storybook/react-vite';

import { Link } from './link';

const meta: Meta<typeof Link> = {
  title: 'Components/Atoms/Link',
  component: Link,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    color: {
      control: 'select',
      options: ['grey', 'blue', 'red'],
    },
    size: {
      control: 'select',
      options: ['sm', 'xs'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Basic: Story = {
  args: {
    children: 'Learn more',
    color: 'blue',
    size: 'sm',
    href: '#',
  },
};
