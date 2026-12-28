import type { Meta, StoryObj } from '@storybook/react-vite';

import { EditContentIcon, SignLineIcon, SparklesIcon } from '@/icons';
import { SectionWithTabs } from './section-with-tabs';

const meta: Meta<typeof SectionWithTabs> = {
  title: 'Components/Organisms/Landing/SectionWithTabs',
  component: SectionWithTabs,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    imageAlt: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof SectionWithTabs>;

export const Basic: Story = {
  args: {
    title: 'Work through every step',
    imageAlt: 'Product illustration',
    tabs: [
      {
        title: 'Edit',
        description: 'Update text and images in the original file.',
        Icon: EditContentIcon,
        imgSrc: '/placeholders/feature.png',
      },
      {
        title: 'Sign',
        description: 'Add a signature or send the file to others.',
        Icon: SignLineIcon,
        imgSrc: '/placeholders/feature.png',
      },
      {
        title: 'Review',
        description: 'Ask AI to summarize the document.',
        Icon: SparklesIcon,
        imgSrc: '/placeholders/feature.png',
      },
    ],
  },
};
