import type { ComponentProps } from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

export const HoverCard = (
  props: ComponentProps<typeof HoverCardPrimitive.Root>,
) => {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />;
};
