import { cn } from "@/lib/utils";
import { type ComponentProps } from "react";

export const SheetHeader = (props: ComponentProps<"div">) => {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4 pt-5", className)}
      {...rest}
    />
  );
};
