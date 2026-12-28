import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type SegmentedOption = { value: string; label: string; icon?: LucideIcon };

const track = "h-7 w-full gap-0.5 bg-muted p-0.5";

type SegmentProps = { option: SegmentedOption; isDefault?: boolean };

function Segment({ option: { value, label, icon: Icon }, isDefault }: SegmentProps) {
  return (
    <ToggleGroupItem
      value={value}
      aria-label={label}
      title={Icon && label}
      className={cn(
        "h-6 min-w-0 flex-1 px-0 text-[0.6875rem] text-muted-foreground hover:bg-transparent aria-pressed:bg-background aria-pressed:shadow-xs dark:aria-pressed:bg-input [&_svg]:size-3.5!",
        isDefault ? "aria-pressed:text-foreground/60" : "aria-pressed:text-foreground",
      )}
    >
      {Icon ? <Icon aria-hidden /> : label}
    </ToggleGroupItem>
  );
}

type SegmentedProps = {
  label: string;
  options: readonly SegmentedOption[];
  value: string;
  onValueChange: (value: string) => void;
  // Pressing the chosen one again gives an empty value.
  deselectable?: boolean;
  // The value comes from the component, and nobody chose it.
  isDefault?: boolean;
};

// One of a few: icons, or up to three words. For more words, use `SelectInput`.
function Segmented({
  label,
  options,
  value,
  onValueChange,
  deselectable = false,
  isDefault = false,
}: SegmentedProps) {
  return (
    <ToggleGroup
      aria-label={label}
      value={[value]}
      deselectable={deselectable}
      onValueChange={(values) => onValueChange(values[0] ?? "")}
      className={track}
    >
      {options.map((option) => (
        <Segment key={option.value} option={option} isDefault={isDefault} />
      ))}
    </ToggleGroup>
  );
}

type TogglesProps = {
  label: string;
  options: readonly SegmentedOption[];
  values: readonly string[];
  onToggle: (value: string, isOn: boolean) => void;
};

// Each on or off by itself, like bold and italic.
function Toggles({ label, options, values, onToggle }: TogglesProps) {
  return (
    <ToggleGroup
      multiple
      aria-label={label}
      value={[...values]}
      onValueChange={(next) => {
        for (const { value } of options) {
          const isOn = next.includes(value);
          if (isOn !== values.includes(value)) onToggle(value, isOn);
        }
      }}
      className={track}
    >
      {options.map((option) => (
        <Segment key={option.value} option={option} />
      ))}
    </ToggleGroup>
  );
}

export { Segmented, Toggles, type SegmentedOption };
