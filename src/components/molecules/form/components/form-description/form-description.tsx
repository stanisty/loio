"use client";
import {cn} from "@/lib/utils"
import {useFormField} from "../../context";
import type {ComponentProps} from "react";


export const FormDescription = (props: ComponentProps<"p">) => {
  const {className, ...rest} = props;

  const {formDescriptionId} = useFormField()

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-dark-600 text-sm", className)}
      {...rest}
    />
  )
}

