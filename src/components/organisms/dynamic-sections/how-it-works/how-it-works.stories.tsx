import type { Meta, StoryObj } from '@storybook/react-vite';

import { HowItWorks } from './how-it-works';

const meta: Meta<typeof HowItWorks> = {
  title: 'Components/Organisms/Dynamic Sections/HowItWorks',
  component: HowItWorks,
  tags: ['autodocs'],
  argTypes: {
    layout: {
      control: 'select',
      options: ['side-by-side', 'stacked'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof HowItWorks>;

export const Basic: Story = {
  args: {
    title: 'How it works',
    description: 'Upload a document, make the changes you need, then send it for signature.',
    layout: 'side-by-side',
    steps: [
      {
        title: 'Upload a file',
        description: 'Drop a PDF or Word document into Loio.',
        image: { src: '/placeholders/step.png', width: 640, height: 400 },
        imagePosition: 'right',
      },
      {
        title: 'Edit and sign',
        description: 'Update the content, then add your signature.',
        image: { src: '/placeholders/step.png', width: 640, height: 400 },
        imagePosition: 'left',
      },
    ],
  },
};
