import type { Meta, StoryObj } from '@storybook/react-vite';

import { FileUploadFilledIcon } from '@/icons';
import { Cta } from './cta';
import { CtaBanner } from './cta-banner';

const meta: Meta<typeof Cta> = {
  title: 'Components/Organisms/Dynamic Sections/Cta',
  component: Cta,
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'periwinkle', 'lilac', 'emerald'],
    },
    mode: {
      control: 'select',
      options: ['upload', 'signup'],
    },
    isLarge: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Cta>;

export const Basic: Story = {
  args: {
    theme: 'blue',
    Icon: FileUploadFilledIcon,
    mode: 'upload',
    onClick: (open) => () => open?.(),
    onDrop: () => undefined,
    uploadSectionContent: {
      title: 'Drop your PDF here',
      subTitle: 'Files should be 5 MB or smaller',
    },
    errorMessage: '',
    documentUploadParams: {
      accept: { 'application/pdf': ['.pdf'] },
      maxSize: 5_000_000,
    },
  },
};

export const Banner: StoryObj<typeof CtaBanner> = {
  render: () => (
    <CtaBanner title="Ready to edit your first document?" buttonText="Upload a PDF" onClick={() => undefined} />
  ),
};
