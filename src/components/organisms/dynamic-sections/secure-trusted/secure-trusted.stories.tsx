import type { Meta, StoryObj } from '@storybook/react-vite';

import { SecureTrusted } from './secure-trusted';

const meta: Meta<typeof SecureTrusted> = {
  title: 'Components/Organisms/Dynamic Sections/SecureTrusted',
  component: SecureTrusted,
  tags: ['autodocs'],
  argTypes: {
    usersCount: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof SecureTrusted>;

export const Basic: Story = {
  args: {
    show: true,
    usersCount: 130000,
    pressPosts: [
      {
        quote: 'Loio made it easy to finish a lease the same afternoon.',
        publicationLink: '/',
        weight: 1,
        press: {
          name: 'Legal Weekly',
          logo: { width: 20, height: 20, mime: 'image/png', url: '/placeholders/press-logo.png' },
        },
      },
      {
        quote: 'The editor is straightforward and the audit trail is clear.',
        publicationLink: '/',
        weight: 2,
        press: {
          name: 'Ops Review',
          logo: { width: 20, height: 20, mime: 'image/png', url: '/placeholders/press-logo.png' },
        },
      },
      {
        quote: 'We replaced three separate tools with one workflow.',
        publicationLink: '/',
        weight: 3,
        press: {
          name: 'Product Notes',
          logo: { width: 20, height: 20, mime: 'image/png', url: '/placeholders/press-logo.png' },
        },
      },
    ],
  },
};
