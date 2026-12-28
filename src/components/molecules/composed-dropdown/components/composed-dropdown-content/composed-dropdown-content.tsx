import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"div">;

export const ComposedDropdownContent = (props: Props) => {
  const { className, ...rest } = props;

  return (
    <div className={cn("flex flex-col rounded-md", className)} {...rest} />
  );
};
