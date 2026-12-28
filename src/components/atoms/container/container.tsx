import type { ComponentProps } from "react";
import { cn } from "@/lib/utils.ts";

export const Container = (props: ComponentProps<"div">) => {
  const { className, ...rest } = props;

  return <div className={cn("max-xs:px-4 max-md:px-5 px-8", className)} {...rest} />;
};
