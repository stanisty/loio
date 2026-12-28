import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { type ComponentProps } from "react";
import { cn } from "../../../../../lib/utils";

export const AvatarImage = ({
  className,
  ...props
}: ComponentProps<typeof AvatarPrimitive.Image>) => {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  );
};
