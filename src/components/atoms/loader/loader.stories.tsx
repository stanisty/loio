import type {Meta, StoryObj} from '@storybook/react-vite';
import {Loader} from './loader';

const meta: Meta<typeof Loader> = {
  title: 'Components/Atoms/Loader',
  component: Loader,
  tags: ['autodocs'],

  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'The size of loader'
    },
    color: {
      control: 'select',
      options: ['white', 'dark', 'green', 'gray', 'danger'],
      description: 'The loader color'
    },
  },
};

export default meta;
type Story = StoryObj<typeof Loader>;

export const Basic: Story = {
  args: {},
};