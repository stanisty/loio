import { type ComponentProps } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const TabsContent = (
  props: ComponentProps<typeof TabsPrimitive.Content>,
) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...rest}
    />
  );
};
