import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const SheetFooter = (props: ComponentProps<"div">) => {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...rest}
    />
  );
};
