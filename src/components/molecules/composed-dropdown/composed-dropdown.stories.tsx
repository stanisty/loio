import type { Meta, StoryObj } from '@storybook/react-vite';

import { ComposedDropdown } from './composed-dropdown';
import { ComposedDropdownContent, ComposedDropdownSeparator } from './components';

const meta: Meta<typeof ComposedDropdown> = {
  title: 'Components/Molecules/ComposedDropdown',
  component: ComposedDropdown,
  tags: ['autodocs'],
  argTypes: {
    triggerVariant: {
      control: 'select',
      options: ['dark', 'black', 'mauve', 'sky', 'default', 'secondary', 'destructive', 'outline', 'ghost', 'white', 'danger', 'link', 'back'],
    },
    triggerSize: {
      control: 'select',
      options: ['xl', 'lg', 'default', 'sm', 'xs', 'icon', 'icon-sm', 'icon-xs'],
    },
    sheetTitle: { control: 'text' },
    hasSheetHeader: { control: 'boolean' },
    hasSheetClose: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof ComposedDropdown>;

const menu = (
  <ComposedDropdownContent className="min-w-40 p-1">
    <button type="button" className="rounded-md px-3 py-2 text-left text-sm hover:bg-grey-300">
      Edit
    </button>
    <ComposedDropdownSeparator />
    <button type="button" className="rounded-md px-3 py-2 text-left text-sm hover:bg-grey-300">
      Delete
    </button>
  </ComposedDropdownContent>
);

export const Basic: Story = {
  args: {
    triggerVariant: 'outline',
    triggerSize: 'icon-sm',
    sheetTitle: 'Actions',
    desktop: menu,
    mobile: menu,
  },
};
