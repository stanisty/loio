import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkCard } from './link-card';

const meta: Meta<typeof LinkCard> = {
  title: 'Components/Atoms/LinkCard',
  component: LinkCard,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    href: { control: 'text' },
    search: { control: 'text' },
    target: { control: 'text' },
    isRegularTitleWeight: { control: 'boolean' },
    hasNotChevron: { control: 'boolean' },
  },
};

export default meta;

export const Basic: StoryObj<typeof LinkCard> = {
  args: {
    title: 'Title Text',
    description: 'This is a list item description.',
    href: '/',
    onClick: () => null,
  },
};
