import { type ComponentProps } from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";

export const SheetClose = (
  props: ComponentProps<typeof SheetPrimitive.Close>,
) => {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
};
