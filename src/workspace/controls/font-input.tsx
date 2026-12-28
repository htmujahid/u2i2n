import { cn } from "cn";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fontGroups } from "../fonts.ts";
import { surface } from "./surface.ts";

const DEFAULT = "default";

type FontInputProps = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
};

// Every font is shown in its own letters.
function FontInput({ label, value, onValueChange }: FontInputProps) {
  return (
    <Select
      value={value || DEFAULT}
      onValueChange={(next) => onValueChange(next === DEFAULT ? "" : String(next))}
    >
      <SelectTrigger
        aria-label={label}
        size="sm"
        className={cn(
          surface,
          "w-full min-w-0 px-2 [&_svg]:size-3.5!",
          !value && "text-muted-foreground",
        )}
        style={{ fontFamily: value }}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="max-h-80">
        <SelectItem value={DEFAULT}>Default</SelectItem>
        {fontGroups.map(({ label, fonts }) => (
          <SelectGroup key={label}>
            <SelectLabel>{label}</SelectLabel>
            {fonts.map(({ name, family }) => (
              <SelectItem
                key={name}
                value={family}
                className="py-1.5 text-sm"
                style={{ fontFamily: family }}
              >
                {name}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

export { FontInput };
