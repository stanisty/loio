import type {ComponentProps} from "react";
import {Command as CommandPrimitive} from "cmdk"
import {cn} from "@/lib/utils.ts";

export const CommandSeparator = (props: ComponentProps<typeof CommandPrimitive.Separator>) => {
  const {className, ...rest} = props

  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("bg-border -mx-1 h-px", className)}
      {...rest}
    />
  )
}
