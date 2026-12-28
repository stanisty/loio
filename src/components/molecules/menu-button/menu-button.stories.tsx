import { type Meta, type StoryObj } from "@storybook/react-vite";
import { MenuButton } from "./menu-button";

const meta: Meta<typeof MenuButton> = {
  title: "Components/Molecules/MenuButton",
  component: MenuButton,
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: "select",
      options: ["default", "active", "secondary"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof MenuButton>;

export const Basic: Story = {
  args: {
    children: "Home",
    notificationsCount: 1,
    loading: false,
    state: "active",
  },
};
