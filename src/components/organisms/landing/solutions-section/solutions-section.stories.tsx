import type { Meta, StoryObj } from '@storybook/react-vite';

import { EditContentIcon, SignLineIcon } from '@/icons';
import { SolutionsSection } from './solutions-section';

const meta: Meta<typeof SolutionsSection> = {
  title: 'Components/Organisms/Landing/SolutionsSection',
  component: SolutionsSection,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    hideImagesOnMobile: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof SolutionsSection>;

export const Basic: Story = {
  args: {
    content: [
      {
        Icon: EditContentIcon,
        bgColor: 'blue',
        title: 'Edit PDFs',
        description: 'Update contracts without converting files.',
        imgSrc: '/placeholders/solution.png',
        linkHref: '/',
        buttonTitle: 'Explore editor',
      },
      {
        Icon: SignLineIcon,
        bgColor: 'lilac',
        title: 'Collect signatures',
        description: 'Send documents and track every signer.',
        imgSrc: '/placeholders/solution.png',
        linkHref: '/',
        buttonTitle: 'See eSign',
      },
    ],
  },
};
