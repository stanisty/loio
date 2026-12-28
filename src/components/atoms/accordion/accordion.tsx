import * as AccordionPrimitive from "@radix-ui/react-accordion"
import type {ComponentProps} from "react";

export const Accordion = (props: ComponentProps<typeof AccordionPrimitive.Root>) => {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />

}
