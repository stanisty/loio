import type { Meta, StoryObj } from '@storybook/react-vite';

import { Features } from './features';

const meta: Meta<typeof Features> = {
  title: 'Components/Organisms/Landing/Features',
  component: Features,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Features>;

const block = (title: string) => ({
  title,
  description: 'A short description of this capability.',
  imageProps: { src: '/placeholders/feature.png', sizes: '40vw' },
  wrapperStyle: { aspectRatio: '680 / 400' },
});

export const Basic: Story = {
  args: {
    rows: [
      { cols: 2, items: [block('Edit PDFs'), block('Sign documents')] },
      { cols: 3, items: [block('Templates'), block('AI review'), block('Storage')] },
    ],
  },
};
