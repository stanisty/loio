import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconWithDot } from "./icon-with-dot";
import { MenuIcon } from "../../../icons";

const meta: Meta<typeof IconWithDot> = {
  title: "Components/Atoms/IconWithDot",
  component: IconWithDot,
  tags: ["autodocs"],
  argTypes: {
    hasDot: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof IconWithDot>;

export const Basic: Story = {
  args: {
    children: <MenuIcon />,
    hasDot: true,
  },
};
