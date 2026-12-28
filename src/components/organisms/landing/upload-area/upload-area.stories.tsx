import { UploadArea } from './upload-area';
import { type Meta, type StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof UploadArea> = {
  title: 'Components/Organisms/Landing/UploadArea',
  component: UploadArea,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof UploadArea>;

export const Basic: Story = {
  args: {
    title: 'Drop your PDF here',
    subTitle: 'Files should be 5 MB or smaller',
  },
};
