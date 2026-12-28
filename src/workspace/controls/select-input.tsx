import { cn } from "cn";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

type SelectInputProps = {
  id?: string;
  label: string;
  options: readonly { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  isDefault?: boolean;
};

function SelectInput({ id, label, options, value, onValueChange, isDefault }: SelectInputProps) {
  return (
    <NativeSelect
      id={id}
      aria-label={label}
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      className={cn(
        "w-full [&_select]:h-7 [&_select]:border-transparent [&_select]:bg-muted [&_select]:hover:border-border [&_svg]:end-2 [&_svg]:size-3.5",
        isDefault && "[&_select]:text-muted-foreground",
      )}
    >
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}>
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

export { SelectInput };
