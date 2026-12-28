import type { Meta, StoryObj } from '@storybook/react-vite';

import { FeatureBlock } from './feature-block';

const meta: Meta<typeof FeatureBlock> = {
  title: 'Components/Organisms/Landing/FeatureBlock',
  component: FeatureBlock,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    hasTextOutside: { control: 'boolean' },
    hasTopPadding: { control: 'boolean' },
    hasRightPadding: { control: 'boolean' },
    hasBottomPadding: { control: 'boolean' },
    hasLeftPadding: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof FeatureBlock>;

export const Basic: Story = {
  args: {
    title: 'Edit text in any PDF',
    description: 'Click a paragraph and type. Loio keeps the original layout.',
    imageProps: {
      src: '/placeholders/feature.png',
      sizes: '50vw',
    },
    wrapperStyle: { aspectRatio: '680 / 400' },
  },
  render: (args) => (
    <div className="max-w-xl">
      <FeatureBlock {...args} />
    </div>
  ),
};
