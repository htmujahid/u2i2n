import type { ReactNode } from "react";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useLength, type LengthOptions } from "./use-length.ts";

type LengthInputProps = LengthOptions & {
  label: string;
  // Shown inside, like W and H next to each other.
  prefix?: ReactNode;
  units?: readonly string[];
  keywords?: readonly string[];
};

const unitLabels: Record<string, string> = { "": "×", "fit-content": "fit", deg: "°" };

function LengthInput({
  label,
  prefix,
  units = ["px", "%", "rem"],
  keywords = [],
  ...options
}: LengthInputProps) {
  const { unit, setUnit, inputProps } = useLength(options);
  const choices = [...units, ...keywords];
  // Only a plain number, like a z-index.
  const hasUnits = choices.some(Boolean);
  return (
    <div className="flex h-7 min-w-0 flex-1 items-center border border-transparent bg-muted text-xs hover:border-border has-[input:focus-visible]:border-ring has-[input:focus-visible]:bg-background">
      {prefix && (
        <span aria-hidden className="ps-2 text-[0.6875rem] text-muted-foreground [&_svg]:size-3">
          {prefix}
        </span>
      )}
      <input
        aria-label={label}
        autoComplete="off"
        spellCheck={false}
        className="h-full w-0 min-w-0 flex-1 bg-transparent ps-2 tabular-nums outline-none placeholder:text-muted-foreground not-focus:data-default:text-muted-foreground"
        {...inputProps}
      />
      {hasUnits && (
        <NativeSelect
          aria-label={`${label} unit`}
          value={choices.includes(unit) ? unit : ""}
          onChange={(event) => {
            const choice = event.target.value;
            if (keywords.includes(choice)) options.onValueChange(choice);
            else setUnit(choice);
          }}
          className="shrink-0 [&_select]:h-6 [&_select]:field-sizing-content [&_select]:border-transparent [&_select]:bg-transparent [&_select]:px-1 [&_select]:text-[0.6875rem] [&_select]:text-muted-foreground [&_select]:hover:text-foreground [&_svg]:hidden"
        >
          {!choices.includes(unit) && <NativeSelectOption value="">–</NativeSelectOption>}
          {choices.map((choice) => (
            <NativeSelectOption key={choice} value={choice}>
              {unitLabels[choice] ?? choice}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      )}
    </div>
  );
}

export { LengthInput };
