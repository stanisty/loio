import type { Meta, StoryObj } from "@storybook/react-vite";
import { Container } from "./container";

const meta: Meta<typeof Container> = {
  title: "Components/Atoms/Container",
  component: Container,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Basic: Story = {
  args: {
    children: "Container",
  },
};
