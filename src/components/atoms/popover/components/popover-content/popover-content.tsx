import { type ComponentProps } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "../../../../../lib/utils";

export const PopoverContent = (
  props: ComponentProps<typeof PopoverPrimitive.Content> & {
    portalProps?: ComponentProps<typeof PopoverPrimitive.Portal>;
  },
) => {
  const { className, align = "center", sideOffset = 4, portalProps, ...rest } = props;

  return (
    <PopoverPrimitive.Portal {...portalProps}>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "font-main bg-background text-dark-800 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 origin-(--radix-popover-content-transform-origin) rounded-md border border-border p-4 shadow-md outline-hidden",
          className,
        )}
        {...rest}
      />
    </PopoverPrimitive.Portal>
  );
};
