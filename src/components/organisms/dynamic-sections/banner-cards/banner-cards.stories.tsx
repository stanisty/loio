import type { Meta, StoryObj } from '@storybook/react-vite';

import { BannerCards } from './banner-cards';

const meta: Meta<typeof BannerCards> = {
  title: 'Components/Organisms/Dynamic Sections/BannerCards',
  component: BannerCards,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BannerCards>;

export const Basic: Story = {
  args: {
    bigCards: [
      {
        title: 'Edit PDFs online',
        description: 'Update text, images, and pages without leaving the browser.',
        href: '/',
        color: 'blue',
      },
      {
        title: 'Sign documents',
        description: 'Collect legally binding eSignatures from anyone.',
        href: '/',
        color: 'emerald',
      },
    ],
    mediumCards: [
      {
        title: 'Templates',
        description: 'Start from lawyer-vetted agreements.',
        href: '/',
        color: 'periwinkle',
      },
      {
        title: 'AI review',
        description: 'Spot risks and missing clauses faster.',
        href: '/',
        color: 'magnolia',
      },
      {
        title: 'Secure storage',
        description: 'Keep signed files in one place.',
        href: '/',
        color: 'paper',
      },
    ],
    smallCards: [
      { title: 'eSign', description: 'Send for signature', href: '/', icon: 'esign' },
      { title: 'PDF editor', description: 'Edit any PDF', href: '/', icon: 'pdf' },
      { title: 'Deal rooms', description: 'Share with counterparties', href: '/', icon: 'deals' },
      { title: 'Templates', description: 'Browse the library', href: '/', icon: 'templates' },
    ],
  },
};
