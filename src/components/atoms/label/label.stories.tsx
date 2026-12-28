import type {StoryObj, Meta } from '@storybook/react-vite';
import {Label} from "@/components";

const meta: Meta = {
  title: "Components/Atoms/Label",
  component: Label,
  tags: ['autodocs']
}

export default meta;

type Story = StoryObj<typeof Label>;

export const Basic: Story = {
  args: {
    children: 'Label',
  },
};
