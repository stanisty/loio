"use client"

import {Slot} from "@radix-ui/react-slot"
import {useFormField} from "../../context";
import {forwardRef, type ComponentProps} from "react";

export const FormControl = forwardRef<HTMLElement, ComponentProps<typeof Slot>>((props, ref) => {
  const {error, formItemId, formDescriptionId, formMessageId} = useFormField()

  return (
    <Slot
      ref={ref}
      data-slot="form-control"
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
})
