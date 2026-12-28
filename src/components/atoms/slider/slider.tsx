import * as SliderPrimitive from '@radix-ui/react-slider';
import type {ComponentProps} from "react";
import {cn} from "@/lib/utils.ts";

export const Slider = (props: ComponentProps<typeof SliderPrimitive.Root>) => {
  const { className, ...rest } = props;

  return (
    <SliderPrimitive.Root
      className={cn("relative flex h-5 w-full touch-none select-none items-center", className)}
      {...rest}
    >
      <SliderPrimitive.Track className="relative h-[2px] grow rounded-full bg-dark-800/20">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-dark-800" />
      </SliderPrimitive.Track>

      <SliderPrimitive.Thumb
        className="block size-2.5 rounded-full bg-dark-800 cursor-pointer"
      />
    </SliderPrimitive.Root>
  );
};
