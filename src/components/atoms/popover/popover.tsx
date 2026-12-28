import { type ComponentProps } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

export const Popover = (
  props: ComponentProps<typeof PopoverPrimitive.Root>,
) => {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
};
