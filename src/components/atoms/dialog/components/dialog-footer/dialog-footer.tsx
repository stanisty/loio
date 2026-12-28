import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const DialogFooter = (props: ComponentProps<"div">) => {
  const { className, ...rest } = props;

  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "justify-end flex-row flex gap-2",
        className,
      )}
      {...rest}
    />
  );
};
