import { type ComponentProps } from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";

export const SheetPortal = (
  props: ComponentProps<typeof SheetPrimitive.Portal>,
) => {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
};
