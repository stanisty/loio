import type {ComponentProps} from "react";
import {Command as CommandPrimitive} from "cmdk"
import {cn} from "@/lib/utils"

export const CommandList = (props: ComponentProps<typeof CommandPrimitive.List>) => {
  const {className, ...rest} = props

  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...rest}
    />
  )
}
