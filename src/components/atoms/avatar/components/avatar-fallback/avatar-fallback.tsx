import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof AvatarPrimitive.Fallback> & {
  initials?: string;
  backgroundColor?: string;
  textColor?: string;
};

export const AvatarFallback = ({
  className,
  initials,
  backgroundColor,
  textColor,
  style,
  children,
  ...props
}: Props) => {
  const mergedStyle = {
    ...style,
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(textColor ? { color: textColor } : {}),
  };

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-sky-100 flex size-full items-center justify-center rounded-full font-medium uppercase",
        className,
      )}
      style={mergedStyle}
      {...props}
    >
      {children ?? initials}
    </AvatarPrimitive.Fallback>
  );
};
