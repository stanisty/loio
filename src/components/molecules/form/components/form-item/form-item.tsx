import {type ComponentProps, useId} from "react";
import {FormItemContext} from "../../context";
import {cn} from "@/lib/utils.ts";

export const FormItem = (props: ComponentProps<"div">) => {
  const { className, ...rest } = props

  const id = useId()
  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn("grid gap-2", className)}
        {...rest}
      />
    </FormItemContext.Provider>
  )
}
