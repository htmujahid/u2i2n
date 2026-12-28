import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import type { button } from "./button.ts";

// A shadcn button has a fixed height, which padding above and below couldn't change.
const withPadding = (style: CSSProperties = {}): CSSProperties =>
  style.paddingTop || style.paddingBottom ? { ...style, height: "auto" } : style;

// Around only an icon, `fit-content` would be narrower than the square it should be.
const asSquare = ({ width, ...style }: CSSProperties): CSSProperties =>
  width === "fit-content" ? style : { width, ...style };

const iconSizes = { xs: "icon-xs", sm: "icon-sm", default: "icon", lg: "icon-lg" } as const;

function ButtonView({ props, attributes }: ElementViewProps<typeof button>) {
  const { text, startIcon, endIcon, variant, size } = props;
  // Around one icon and nothing else it's a square.
  const isSquare = !text && !(startIcon && endIcon);
  const style = withPadding(attributes.style as CSSProperties);
  return (
    <Button
      {...attributes}
      style={isSquare ? asSquare(style) : style}
      variant={variant}
      size={isSquare ? iconSizes[size] : size}
    >
      <ButtonLabel startIcon={startIcon} endIcon={endIcon} label={text} />
    </Button>
  );
}

export { ButtonView };
