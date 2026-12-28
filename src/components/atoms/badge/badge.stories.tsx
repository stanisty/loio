import { Badge } from './badge';
import { type Meta, type StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Badge> = {
  title: 'Components/Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The content of the badge',
    },
    variant: {
      control: 'select',
      options: [
        'signed',
        'in-progress',
        'waiting',
        'waiting-for-you',
        'expired',
        'revoked',
        'declined',
        'filled',
        'self-signed',
        'orange',
      ],
    },
    rounding: {
      control: 'select',
      options: ['default', 'full'],
    },
    px: {
      control: 'select',
      options: ['default', 'none'],
    },
    asChild: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Basic: Story = {
  args: {
    children: 'Badge',
    variant: 'filled',
    rounding: 'default',
    px: 'default',
  },
};
