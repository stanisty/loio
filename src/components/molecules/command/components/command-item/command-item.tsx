import type {ComponentProps} from "react";
import {Command as CommandPrimitive} from "cmdk"
import {cn} from "@/lib/utils.ts";

export const CommandItem = (props: ComponentProps<typeof CommandPrimitive.Item>) => {
  const {className, ...rest} = props

  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "cursor-pointer text-dark-800 font-medium data-[selected=true]:bg-grey-300 data-[selected=true]:text-dark-800 [&_svg:not([class*='text-'])]:text-dark-400 relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...rest}
    />
  )
}
