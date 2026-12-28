import { BaseHeader } from './base-header';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarImage, Button, Input } from '../../atoms';
import { CrownIcon, CustomerServiceIcon, SearchIcon } from '../../../icons';

const meta: Meta<typeof BaseHeader> = {
  title: 'Components/Organisms/Base Header',
  component: BaseHeader,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BaseHeader>;

export const Basic: Story = {
  args: {
    onBack: () => {},
    search: (
      <>
        <Input
          wrapperClassName="max-md:hidden"
          className="border-2 max-w-70 bg-grey-200 border-grey-200"
          placeholder="Search"
          leftIcon={<SearchIcon />}
        />
        <Button className="hidden max-md:flex size-8" variant="secondary" size="icon-sm">
          <SearchIcon className="size-4" />
        </Button>
      </>
    ),
    buttons: [
      {
        children: 'Upgrade',
        variant: 'secondary',
        onClick: () => console.log('Upgrade'),
        leftIcon: <CrownIcon className="size-4" />,
        key: 'upgrade',
      },
      {
        children: 'Help',
        variant: 'outline',
        onClick: () => console.log('Help'),
        leftIcon: <CustomerServiceIcon className="size-4" />,
        key: 'help',
      },
    ],
    topRightNode: (
      <Avatar size={7}>
        <AvatarImage />
        <AvatarFallback className="bg-sky-100">CY</AvatarFallback>
      </Avatar>
    ),
  },
};
