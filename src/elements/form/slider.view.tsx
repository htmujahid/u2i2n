import type { ComponentProps } from "react";
import { Slider } from "@/components/ui/slider";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { slider } from "./slider.ts";
import { useControlGroup } from "./use-control.ts";

function SliderView({ props, attributes }: ElementViewProps<typeof slider>) {
  const control = useControlGroup("Slider");
  return (
    <Slider
      key={props.value}
      {...(attributes as ComponentProps<typeof Slider>)}
      {...control}
      defaultValue={[Number(props.value)]}
    />
  );
}

export { SliderView };
