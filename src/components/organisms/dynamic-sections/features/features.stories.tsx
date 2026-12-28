import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionFeatures } from './features';

const meta: Meta<typeof SectionFeatures> = {
  title: 'Components/Organisms/Dynamic Sections/Features',
  component: SectionFeatures,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SectionFeatures>;

export const Basic: Story = {
  args: {
    rows: [
      {
        items: [
          {
            title: 'Edit any PDF',
            description: 'Change text, replace images, and rearrange pages.',
            variation: 'wide',
            image: { src: '/placeholders/feature.png', width: 680, height: 400 },
          },
        ],
      },
      {
        items: [
          {
            title: 'Fill forms',
            description: 'Complete fields without printing.',
            variation: 'narrowTextInside',
            image: { src: '/placeholders/feature.png', width: 680, height: 400 },
          },
          {
            title: 'Add signatures',
            description: 'Sign or request signatures in a few clicks.',
            variation: 'narrowTextInside',
            image: { src: '/placeholders/feature.png', width: 680, height: 400 },
          },
          {
            title: 'Share securely',
            description: 'Send a finished document with an audit trail.',
            variation: 'narrowTextOutside',
            image: { src: '/placeholders/feature.png', width: 680, height: 400 },
          },
        ],
      },
    ],
  },
};
