import { cn } from "cn";
import { LinkIcon, UnlinkIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Toggle } from "@/components/ui/toggle";
import type { StyleProperty } from "@/editor/core/index.ts";
import { useLength } from "./use-length.ts";

const sides = ["Top", "Right", "Bottom", "Left"] as const;

const places = {
  Top: "col-start-2 row-start-1",
  Right: "col-start-3 row-start-2",
  Bottom: "col-start-2 row-start-3",
  Left: "col-start-1 row-start-2",
};

type SideInputProps = {
  label: string;
  property: StyleProperty;
  value: string;
  computed: string;
  className?: string;
  onValueChange: (value: string) => void;
};

function SideInput({ label, className, ...options }: SideInputProps) {
  const { unit, isTyping, inputProps } = useLength(options);
  const text = inputProps.value;
  // There's no room for a unit, so only an unusual one is shown, and not in the way of typing.
  const showsUnit = !isTyping && (unit === "%" || unit === "rem");
  return (
    <input
      aria-label={label}
      title={label}
      autoComplete="off"
      className={cn(
        "h-6 w-9 justify-self-center bg-transparent text-center text-[0.6875rem] tabular-nums outline-none placeholder:text-muted-foreground not-focus:data-default:text-muted-foreground hover:bg-background focus:placeholder:text-transparent focus-visible:bg-background focus-visible:ring-1 focus-visible:ring-ring",
        className,
      )}
      {...inputProps}
      value={showsUnit ? text.replace(/^-?[\d.]+$/, `$&${unit}`) : text}
    />
  );
}

type Side = (typeof sides)[number];

type BoxSidesProps = {
  label: string;
  propertyOf: (side: Side) => StyleProperty;
  // Starts with one value for every side, as long as they're the same.
  startsLinked?: boolean;
  // Drawn around another box, instead of inside one.
  isOuter?: boolean;
  styles: { [Property in StyleProperty]?: string };
  computed: (property: StyleProperty) => string;
  onStylesChange: (styles: { [Property in StyleProperty]?: string }) => void;
  children?: ReactNode;
};

// The four sides around what's inside, like the box model in a browser's inspector.
function BoxSides({
  label,
  propertyOf,
  startsLinked = false,
  isOuter = false,
  styles,
  computed,
  onStylesChange,
  children,
}: BoxSidesProps) {
  const properties = sides.map(propertyOf);
  const areEqual = new Set(properties.map((property) => styles[property])).size === 1;
  const [isLinked, setLinked] = useState(startsLinked && areEqual);

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "relative grid flex-1 grid-cols-[2.25rem_minmax(0,1fr)_2.25rem] grid-rows-[1.5rem_minmax(1.5rem,auto)_1.5rem] items-center gap-0.5 border p-0.5",
        isOuter ? "border-dashed bg-muted/50" : "bg-muted",
      )}
    >
      <span className="absolute start-1.5 top-1 text-[0.625rem] text-muted-foreground">
        {label}
      </span>
      <Toggle
        pressed={isLinked}
        onPressedChange={(pressed) => setLinked(pressed)}
        aria-label={`Change every side of the ${label.toLowerCase()} together`}
        title="All sides together"
        className="absolute end-0.5 top-0.5 size-5 h-5 min-w-5 p-0 text-muted-foreground aria-pressed:bg-transparent aria-pressed:text-blue-500 [&_svg]:size-3!"
      >
        {isLinked ? <LinkIcon aria-hidden /> : <UnlinkIcon aria-hidden />}
      </Toggle>
      {sides.map((side, index) => (
        <SideInput
          key={side}
          label={`${label} ${side.toLowerCase()}`}
          property={properties[index]}
          value={styles[properties[index]] ?? ""}
          computed={computed(properties[index])}
          className={places[side]}
          onValueChange={(value) => {
            const changed = isLinked ? properties : [properties[index]];
            onStylesChange(Object.fromEntries(changed.map((property) => [property, value])));
          }}
        />
      ))}
      <div className="col-start-2 row-start-2 grid">
        {children ?? <div className="h-6 border bg-background" />}
      </div>
    </div>
  );
}

export { BoxSides, type Side };
