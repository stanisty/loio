import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Combobox, type ComboboxOption, type ComboboxProps } from './combobox';

const hintOptions: ComboboxOption[] = [
  { value: 'Enter text' },
  { value: 'Full legal name' },
  { value: 'Email address' },
  { value: 'Company name' },
  { value: 'Job title' },
  { value: 'Phone number' },
  { value: 'Street address' },
  { value: 'City, state, ZIP' },
  { value: 'Custom approval note' },
  { value: 'Internal reference number' },
];

const meta: Meta<typeof Combobox> = {
  title: 'Components/Atoms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: {
    placeholder: 'Select hint',
    emptyLabel: 'No hints found.',
    disabled: false,
    invalid: false,
    shouldFilter: true,
  },
  argTypes: {
    placeholder: {
      control: 'text',
    },
    emptyLabel: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
    invalid: {
      control: 'boolean',
    },
    shouldFilter: {
      control: 'boolean',
    },
    value: {
      control: 'text',
    },
    selectedValue: {
      control: false,
    },
    options: {
      control: false,
    },
    onValueChange: {
      control: false,
    },
  },
};

export default meta;

type Story = StoryObj<typeof Combobox>;

type ComboboxExampleProps = Omit<ComboboxProps, 'onValueChange' | 'options' | 'value'> & {
  initialValue?: string;
};

const getSelectedValue = (value: string): string | undefined => {
  return hintOptions.some((option) => option.value === value) ? value : undefined;
};

const ComboboxExample = ({ initialValue = '', ...args }: ComboboxExampleProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <Combobox
      {...args}
      value={value}
      selectedValue={getSelectedValue(value)}
      options={hintOptions}
      onValueChange={setValue}
      rootClassName="w-72"
    />
  );
};

export const Basic: Story = {
  render: (args) => (
    <div className="bg-dark-900 inline-flex rounded-md p-4">
      <ComboboxExample {...args} />
    </div>
  ),
};

export const Filled: Story = {
  render: (args) => (
    <div className="bg-dark-900 inline-flex rounded-md p-4">
      <ComboboxExample {...args} initialValue="Email address" />
    </div>
  ),
};

export const Unfiltered: Story = {
  args: {
    shouldFilter: false,
  },
  render: (args) => (
    <div className="bg-dark-900 inline-flex rounded-md p-4">
      <ComboboxExample {...args} initialValue="Custom editable hint" />
    </div>
  ),
};

export const Error: Story = {
  args: {
    invalid: true,
  },
  render: (args) => (
    <div className="bg-dark-900 inline-flex rounded-md p-4">
      <ComboboxExample {...args} initialValue="Email address" />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: undefined,
  },
  render: (args) => (
    <div className="bg-dark-900 inline-flex rounded-md p-4">
      <ComboboxExample {...args} initialValue="Company name" />
    </div>
  ),
};
