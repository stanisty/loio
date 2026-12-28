"use client"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import type {ComponentProps} from "react";

export const TooltipProvider = (props: ComponentProps<typeof TooltipPrimitive.Provider>) => {
  const {
    delayDuration = 0,
    ...rest
  } = props

  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...rest}
    />
  )
}
