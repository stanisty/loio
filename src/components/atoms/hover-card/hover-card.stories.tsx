import type { Meta } from "@storybook/react-vite";
import { HoverCard } from "./hover-card";
import { HoverCardContent, HoverCardTrigger } from "./components";

const meta: Meta = {
  title: "Components/Atoms/HoverCard",
  component: HoverCard,
};

export default meta;

export const Basic = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger>Hover</HoverCardTrigger>
      <HoverCardContent>
        The React Framework – created and maintained by @vercel.
      </HoverCardContent>
    </HoverCard>
  ),
};
