import { type Meta, type StoryObj } from '@storybook/react-vite';
import { DropdownMenu } from './dropdown-menu';
import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuSubContent,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
} from './components';
import { useState } from 'react';

const MockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_128_3527)">
      <path
        d="M8 1.33332C8.98816 1.33231 9.96414 1.55143 10.857 1.97476C11.7499 2.39808 12.5373 3.01499 13.162 3.78065L8.94266 7.99998L13.162 12.2193C12.5373 12.985 11.7499 13.6019 10.857 14.0252C9.96414 14.4485 8.98816 14.6677 8 14.6667C4.318 14.6667 1.33333 11.682 1.33333 7.99998C1.33333 4.31798 4.318 1.33332 8 1.33332ZM8 2.66665C7.15861 2.6668 6.3292 2.86601 5.57954 3.24801C4.82987 3.63001 4.18122 4.18396 3.68658 4.86459C3.19194 5.54522 2.86535 6.33322 2.7335 7.16421C2.60165 7.99519 2.66828 8.84558 2.92793 9.6459C3.18759 10.4462 3.63292 11.1737 4.22752 11.769C4.82212 12.3643 5.54913 12.8105 6.34914 13.0711C7.14915 13.3317 7.99946 13.3993 8.8306 13.2684C9.66174 13.1375 10.4501 12.8118 11.1313 12.318L11.27 12.2133L7.05666 7.99998L11.27 3.78598L11.1313 3.68198C10.2772 3.06106 9.25729 2.70895 8.202 2.67065L8 2.66665ZM8 3.33332C8.26521 3.33332 8.51957 3.43867 8.7071 3.62621C8.89464 3.81375 9 4.0681 9 4.33332C9 4.59853 8.89464 4.85289 8.7071 5.04042C8.51957 5.22796 8.26521 5.33332 8 5.33332C7.73478 5.33332 7.48042 5.22796 7.29289 5.04042C7.10535 4.85289 7 4.59853 7 4.33332C7 4.0681 7.10535 3.81375 7.29289 3.62621C7.48042 3.43867 7.73478 3.33332 8 3.33332Z"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip0_128_3527">
        <rect width="16" height="16" fill="currentColor" />
      </clipPath>
    </defs>
  </svg>
);

const meta: Meta = {
  title: 'Components/Atoms/DropdownMenu',
  tags: ['autodocs'],
  component: DropdownMenu,
};

export default meta;

const MenuContent = () => {
  return (
    <>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <MockIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuRadioItem value="on">Billing (radio)</DropdownMenuRadioItem>
        <DropdownMenuCheckboxItem>Billing (checkbox)</DropdownMenuCheckboxItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Keyboard shortcuts</DropdownMenuItem>
        <DropdownMenuItem disabled>Disabled</DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem>Team</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
              <DropdownMenuItem>Message</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>More...</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        <DropdownMenuItem>New Team</DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>GitHub</DropdownMenuItem>
      <DropdownMenuItem>Support</DropdownMenuItem>
      <DropdownMenuItem disabled>
        <MockIcon />
        API
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>Log out</DropdownMenuItem>
    </>
  );
};

export const Basic: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger mobileChildren={<MockIcon />}>Open</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          {MenuContent()}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

export const Dark: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <DropdownMenu open={open} onOpenChange={setOpen} variant="dark">
        <DropdownMenuTrigger mobileChildren={<MockIcon />}>Open</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <MenuContent />
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

export const Black: StoryObj = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <DropdownMenu open={open} onOpenChange={setOpen} variant="black">
        <DropdownMenuTrigger mobileChildren={<MockIcon />}>Open</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <MenuContent />
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};
