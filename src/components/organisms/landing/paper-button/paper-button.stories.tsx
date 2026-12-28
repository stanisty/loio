import type { Meta, StoryObj } from '@storybook/react-vite';

import { PaperButton } from './paper-button';

const meta: Meta<typeof PaperButton> = {
  title: 'Components/Organisms/Landing/PaperButton',
  component: PaperButton,
  tags: ['autodocs'],
  argTypes: {
    href: { control: 'text' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof PaperButton>;

export const Basic: Story = {
  args: {
    href: '/',
    children: 'Explore templates',
  },
};
