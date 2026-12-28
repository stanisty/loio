import { CtaButton } from './cta-button';
import { type Meta, type StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof CtaButton> = {
  title: 'Components/Organisms/Landing/CtaButton',
  component: CtaButton,
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['grass', 'lilac', 'blue', 'emerald'],
    },
    cta: {
      control: 'select',
      options: ['upload', 'signup'],
    },
    loading: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof CtaButton>;

export const Basic: Story = {
  args: {
    theme: 'grass',
  },
};
