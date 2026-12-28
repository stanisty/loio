import type {ComponentProps} from "react";
import {Command as CommandPrimitive} from "cmdk"
import {cn} from "@/lib/utils.ts";

export const CommandGroup = (props: ComponentProps<typeof CommandPrimitive.Group>) => {
  const {className, ...rest} = props

  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "text-dark-400 [&_[cmdk-group-heading]]:text-dark-400 overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        className
      )}
      {...rest}
    />
  )
}
