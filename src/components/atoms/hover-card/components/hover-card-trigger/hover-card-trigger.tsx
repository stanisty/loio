import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import type { ComponentProps } from "react";

export const HoverCardTrigger = (
  props: ComponentProps<typeof HoverCardPrimitive.Trigger>,
) => {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  );
};
