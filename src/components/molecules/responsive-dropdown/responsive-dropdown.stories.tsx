import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@/components/atoms';
import {
  ResponsiveDropdown,
  ResponsiveDropdownContent,
  ResponsiveDropdownItem,
  ResponsiveDropdownSeparator,
  ResponsiveDropdownTrigger,
} from '.';

const meta: Meta<typeof ResponsiveDropdown> = {
  title: 'Components/Molecules/ResponsiveDropdown',
  component: ResponsiveDropdown,
  tags: ['autodocs'],
  argTypes: {
    isResponsive: { control: 'boolean' },
    variant: {
      control: 'select',
      options: ['default', 'dark', 'black'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ResponsiveDropdown>;

const Menu = ({ isResponsive, variant }: { isResponsive: boolean; variant?: 'default' | 'dark' | 'black' }) => (
  <ResponsiveDropdown isResponsive={isResponsive} variant={variant}>
    <ResponsiveDropdownTrigger>
      <Button variant="outline">Open menu</Button>
    </ResponsiveDropdownTrigger>
    <ResponsiveDropdownContent>
      <ResponsiveDropdownItem>Rename</ResponsiveDropdownItem>
      <ResponsiveDropdownItem>Duplicate</ResponsiveDropdownItem>
      <ResponsiveDropdownSeparator />
      <ResponsiveDropdownItem variant="destructive">Delete</ResponsiveDropdownItem>
    </ResponsiveDropdownContent>
  </ResponsiveDropdown>
);

export const Basic: Story = {
  args: {
    isResponsive: false,
    variant: 'default',
  },
  render: (args) => <Menu isResponsive={Boolean(args.isResponsive)} variant={args.variant} />,
};

export const MobileDialog: Story = {
  args: {
    isResponsive: true,
    variant: 'default',
  },
  render: (args) => <Menu isResponsive={Boolean(args.isResponsive)} variant={args.variant} />,
};
