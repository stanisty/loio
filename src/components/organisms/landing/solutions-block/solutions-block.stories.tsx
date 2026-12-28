import type { Meta, StoryObj } from '@storybook/react-vite';

import { EditContentIcon } from '@/icons';
import { SolutionsBlock } from './solutions-block';

const meta: Meta<typeof SolutionsBlock> = {
  title: 'Components/Organisms/Landing/SolutionsBlock',
  component: SolutionsBlock,
  tags: ['autodocs'],
  argTypes: {
    bgColor: {
      control: 'select',
      options: ['periwinkle', 'lilac', 'blue'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    buttonTitle: { control: 'text' },
    linkHref: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof SolutionsBlock>;

export const Basic: Story = {
  args: {
    Icon: EditContentIcon,
    bgColor: 'periwinkle',
    title: 'Edit PDFs',
    description: 'Change the document without leaving the browser.',
    imgSrc: '/placeholders/solution.png',
    linkHref: '/',
    buttonTitle: 'Explore editor',
  },
};
