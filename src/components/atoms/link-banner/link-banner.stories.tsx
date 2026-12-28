import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkBanner } from './link-banner';

const meta: Meta<typeof LinkBanner> = {
  title: 'Components/Atoms/LinkBanner',
  component: LinkBanner,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['tea', 'magnolia', 'azure'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    buttonTitle: { control: 'text' },
    href: { control: 'text' },
  },
};

export default meta;

export const Basic: StoryObj<typeof LinkBanner> = {
  args: {
    title: 'About Loio',
    description: 'Comprehensive information on various legal topics you may need to solve your legal issue.',
    buttonTitle: 'Start Reading',
    href: '/',
    onClick: () => null,
    Link: 'a',
  },
};
