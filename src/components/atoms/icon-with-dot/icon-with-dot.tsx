import type { ComponentProps } from "react";
import { cn } from "../../../lib/utils";

type Props = ComponentProps<"div"> & {
  hasDot?: boolean;
};

export const IconWithDot = (props: Props) => {
  const { children, className, hasDot, ...rest } = props;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center, w-fit",
        className,
      )}
      {...rest}
    >
      {hasDot && (
        <div
          className={
            "absolute top-0 right-0 size-1.5 rounded-full bg-supper-orange-100 border border-white"
          }
        />
      )}
      {children}
    </div>
  );
};
