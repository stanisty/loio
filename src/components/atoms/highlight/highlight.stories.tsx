import type { Meta } from '@storybook/react-vite';
import { Highlight } from './highlight';

const meta: Meta<typeof Highlight> = {
  title: 'Components/Atoms/Highlight',
  component: Highlight,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    search: { control: 'text' },
    variant: {
      control: 'select',
      options: ['bold', 'colored'],
    },
  },
};

export default meta;

export const Basic = {
  args: {
    children: 'Text',
    search: 'T',
  },
};
