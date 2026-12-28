import * as DialogPrimitive from "@radix-ui/react-dialog";
import { type ComponentProps } from "react";
import { cn } from "../../../../../lib/utils";

export const DialogTrigger = (
  props: ComponentProps<typeof DialogPrimitive.Trigger>,
) => {
  const { className, ...rest } = props;

  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      className={cn("cursor-pointer", className)}
      {...rest}
    />
  );
};
