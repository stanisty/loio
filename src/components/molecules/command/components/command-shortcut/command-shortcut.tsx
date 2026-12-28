import type {ComponentProps} from "react";
import {cn} from "@/lib/utils.ts";

export const CommandShortcut = (props: ComponentProps<"span">) => {
  const {className, ...rest} = props

  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "text-dark-600 ml-auto text-xs tracking-widest",
        className
      )}
      {...rest}
    />
  )
}
