import { type ComponentProps } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

export const PopoverClose = (
  props: ComponentProps<typeof PopoverPrimitive.Close>,
) => {
  return <PopoverPrimitive.Close data-slot="popover-anchor" {...props} />;
};