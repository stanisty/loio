import { type Meta, type StoryObj } from "@storybook/react-vite";
import { Popover } from "./popover";
import { PopoverContent, PopoverTrigger } from "./components";

const meta: Meta = {
  title: "Components/Atoms/Popover",
  tags: ["autodocs"],
  component: Popover,
};

export default meta;

export const Basic: StoryObj = {
  render: () => (
    <Popover>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>Place content for the popover here.</PopoverContent>
    </Popover>
  ),
};
