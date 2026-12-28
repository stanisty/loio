import type {ComponentProps} from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

export const TooltipTrigger = (props: ComponentProps<typeof TooltipPrimitive.Trigger>)=> {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}
