import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const avatarGroupVariants = cva(
  "flex items-center *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:ring-2",
  {
    variants: {
      spacing: {
        none: "space-x-0",
        sm: "-space-x-1",
        md: "-space-x-2",
        lg: "-space-x-3",
      },
    },
    defaultVariants: {
      spacing: "md",
    },
  },
);

type Props = ComponentProps<"div"> & VariantProps<typeof avatarGroupVariants>;

export const AvatarGroup = (props: Props) => {
  const { className, spacing, ...rest } = props;

  return (
    <div
      role="group"
      data-slot="avatar-group"
      className={cn(avatarGroupVariants({ spacing }), className)}
      {...rest}
    />
  );
};
