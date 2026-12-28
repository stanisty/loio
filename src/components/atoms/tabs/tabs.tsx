"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";

export const Tabs = (props: ComponentProps<typeof TabsPrimitive.Root>) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn(
        "flex flex-col gap-2 data-[orientation=vertical]:flex-row",
        className,
      )}
      {...rest}
    />
  );
};
