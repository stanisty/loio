import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionSolutions } from './solutions';

const meta: Meta<typeof SectionSolutions> = {
  title: 'Components/Organisms/Dynamic Sections/Solutions',
  component: SectionSolutions,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof SectionSolutions>;

export const Basic: Story = {
  args: {
    title: 'Loio is for your entire agreement process',
    items: [
      {
        title: 'Edit PDFs',
        description: 'Update contracts without converting files.',
        buttonTitle: 'Explore editor',
        linkHref: '/',
        bgColor: 'blue',
        icon: 'edit',
        imgSrc: '/placeholders/solution.png',
      },
      {
        title: 'Collect signatures',
        description: 'Send documents and track every signer.',
        buttonTitle: 'See eSign',
        linkHref: '/',
        bgColor: 'periwinkle',
        icon: 'sign',
        imgSrc: '/placeholders/solution.png',
      },
    ],
  },
};
