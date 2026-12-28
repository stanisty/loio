import { Progress } from "./progress";
import { type Meta, type StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Progress> = {
  title: "Components/Atoms/Progress",
  component: Progress,
  tags: ["autodocs"],
  argTypes: {
    progress: { control: "number" },
    max: { control: "number" },
    inverse: { control: "boolean" },
    disabled: { control: "boolean" },
    hasNotIndicator: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Basic: Story = {
  args: {
    progress: 20,
    max: 100,
  },
};
