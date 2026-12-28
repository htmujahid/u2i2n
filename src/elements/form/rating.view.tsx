import { Rating, RatingItem } from "@ui-sdk/react/rating";
import { StarIcon } from "lucide-react";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { rating } from "./rating.ts";
import { useControlGroup } from "./use-control.ts";

function RatingView({ props, attributes }: ElementViewProps<typeof rating>) {
  const control = useControlGroup("Rating");
  return (
    <Rating
      key={props.value}
      {...attributes}
      {...control}
      defaultValue={Math.min(Math.max(Math.round(Number(props.value) || 0), 0), 5)}
      className="flex w-fit gap-1"
    >
      <RatingItem className="relative text-muted-foreground/50 data-filled:text-foreground data-filled:[&_svg]:fill-current">
        <StarIcon aria-hidden className="size-5" />
      </RatingItem>
    </Rating>
  );
}

export { RatingView };
