import { type ComponentProps } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

export const PopoverAnchor = (
  props: ComponentProps<typeof PopoverPrimitive.Anchor>,
) => {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
};
