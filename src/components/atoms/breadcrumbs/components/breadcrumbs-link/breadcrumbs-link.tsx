import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";

type Props = ComponentProps<'a'> & {
  asChild: boolean
}

export const BreadcrumbsLink = (props: Props) => {
  const {className, asChild, ...rest} = props

  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn("hover:text-dark-800 transition-colors", className)}
      {...rest}
    />
  )
};
