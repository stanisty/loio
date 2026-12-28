import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditorButton } from './editor-button';

const meta: Meta<typeof EditorButton> = {
  title: 'Components/Atoms/EditorButton',
  component: EditorButton,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['back', 'forward'],
    },
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof EditorButton>;

export const Basic: Story = {
  args: {
    direction: 'back',
  },
};
