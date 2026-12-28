import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';

import { ContenteditableInput } from './contenteditable-input';

const meta: Meta<typeof ContenteditableInput> = {
  title: 'Components/Atoms/ContenteditableInput',
  component: ContenteditableInput,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    color: {
      control: 'select',
      options: ['default', 'grey'],
    },
    inputMode: {
      control: 'select',
      options: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'],
    },
    placeholder: {
      control: 'text',
    },
    error: {
      control: 'text',
      description: 'Error message shown below the input',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof ContenteditableInput>;

/** Wrapper that keeps local state but syncs when the Storybook control changes. */
const Controlled = (args: React.ComponentProps<typeof ContenteditableInput>) => {
  const [value, setValue] = useState(args.value ?? '');

  useEffect(() => {
    setValue(args.value ?? '');
  }, [args.value]);

  return <ContenteditableInput {...args} value={value} onChange={setValue} />;
};

export const Basic: Story = {
  args: {
    size: 'md',
    color: 'default',
    placeholder: 'Type something…',
    value: '',
  },
  render: (args) => <Controlled {...args} />,
};

export const WithError: Story = {
  args: {
    size: 'md',
    placeholder: 'Enter your email',
    error: 'This field is required',
    value: '',
  },
  render: (args) => <Controlled {...args} />,
};

export const Disabled: Story = {
  args: {
    size: 'md',
    placeholder: 'Disabled input',
    disabled: true,
    value: 'Cannot edit this',
  },
  render: (args) => <Controlled {...args} />,
};

export const Sizes: Story = {
  render: () => {
    const [values, setValues] = useState({ sm: '', md: '', lg: '', xl: '' });
    return (
      <div className="flex flex-col gap-4 w-80">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <ContenteditableInput
            key={size}
            size={size}
            placeholder={`Size: ${size}`}
            value={values[size]}
            onChange={(v) => setValues((prev) => ({ ...prev, [size]: v }))}
          />
        ))}
      </div>
    );
  },
};

export const LongContent: Story = {
  args: {
    size: 'lg',
    placeholder: 'Type a long value…',
    value: 'This is a very long value that should overflow and clip just like a native input element does',
  },
  render: (args) => (
    <div className="w-64">
      <Controlled {...args} />
    </div>
  ),
};
