import type {ComponentProps} from "react";
import {TooltipProvider} from "./components";
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

export const Tooltip = (props: ComponentProps<typeof TooltipPrimitive.Root>) => {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}
