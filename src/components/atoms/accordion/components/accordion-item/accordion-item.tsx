import * as AccordionPrimitive from "@radix-ui/react-accordion"
import type {ComponentProps} from "react";
import {cn} from "@/lib/utils.ts";

export const AccordionItem = (props: ComponentProps<typeof AccordionPrimitive.Item>) => {
  const {className, ...rest} = props

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
      {...rest}
    />
  )

}
