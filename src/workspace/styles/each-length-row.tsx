import type { LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Toggle } from "@/components/ui/toggle";
import type { StyleProperty } from "@/editor/core/index.ts";
import { ControlRow } from "../controls/control-row.tsx";
import { LengthInput } from "../controls/length-input.tsx";
import { useStyles } from "./use-styles.ts";

type EachLengthRowProps = {
  label: string;
  // Sets all of them in CSS, like `borderRadius`. It's only read, as the two don't mix.
  shorthand: StyleProperty;
  parts: readonly { label: string; prefix: ReactNode; property: StyleProperty }[];
  toggleLabel: string;
  icon: LucideIcon;
  units?: readonly string[];
};

// One length for every side or corner, that opens into one for each.
function EachLengthRow({
  label,
  shorthand,
  parts,
  toggleLabel,
  icon: Icon,
  units,
}: EachLengthRowProps) {
  const { styles, isChanged, computed, set } = useStyles();
  const valueOf = (property: StyleProperty) => styles[property] ?? styles[shorthand] ?? "";
  const values = new Set(parts.map(({ property }) => valueOf(property)));
  const looks = new Set(parts.map(({ property }) => computed(property)));
  const [isSplit, setSplit] = useState(values.size > 1);

  const setParts = (value: (property: StyleProperty) => string) =>
    set({
      [shorthand]: "",
      ...Object.fromEntries(parts.map(({ property }) => [property, value(property)])),
    });

  return (
    <>
      <ControlRow
        label={label}
        onReset={
          isChanged(shorthand) || parts.some(({ property }) => isChanged(property))
            ? () => setParts(() => "")
            : undefined
        }
      >
        <LengthInput
          label={label}
          property={shorthand}
          units={units}
          value={values.size === 1 ? [...values][0] : ""}
          computed={looks.size === 1 ? [...looks][0] : "Mixed"}
          onValueChange={(value) => setParts(() => value)}
        />
        <Toggle
          pressed={isSplit}
          onPressedChange={(pressed) => setSplit(pressed)}
          aria-label={toggleLabel}
          title={toggleLabel}
          className="size-7 h-7 min-w-7 shrink-0 bg-muted p-0 text-muted-foreground aria-pressed:text-blue-500 [&_svg]:size-3.5!"
        >
          <Icon aria-hidden />
        </Toggle>
      </ControlRow>
      {isSplit && (
        <div role="group" aria-label={toggleLabel} className="grid grid-cols-2 gap-1.5 ps-19">
          {parts.map((part) => (
            <LengthInput
              key={part.property}
              label={part.label}
              prefix={part.prefix}
              property={part.property}
              units={units}
              value={valueOf(part.property)}
              computed={computed(part.property)}
              onValueChange={(value) =>
                setParts((property) => (property === part.property ? value : valueOf(property)))
              }
            />
          ))}
        </div>
      )}
    </>
  );
}

export { EachLengthRow };
