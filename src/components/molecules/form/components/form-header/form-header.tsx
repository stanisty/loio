import type {ComponentProps} from "react";
import {cn} from "@/lib/utils.ts";

type Props = Omit<ComponentProps<'div'>, 'children'> & {
  title: string;
  subTitle?: string;
}

export const FormHeader = (props: Props) => {
  const {title, subTitle, className} = props

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <h3 className='font-semibold'>{title}</h3>
      <p className='text-dark-600 text-sm'>{subTitle}</p>
    </div>
  )
}
