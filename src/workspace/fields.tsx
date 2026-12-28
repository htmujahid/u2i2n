import { cn } from "cn";
import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { FieldComponents, FieldProps } from "@/editor/react/index.ts";
import { elements } from "@/elements/index.ts";
import { IconPicker } from "./controls/icon-picker.tsx";
import { ControlRow } from "./controls/control-row.tsx";
import { Segmented } from "./controls/segmented.tsx";
import { SelectInput } from "./controls/select-input.tsx";
import { surface } from "./controls/surface.ts";

function TextField({ label, hint, placeholder, value, onValueChange }: FieldProps<"text">) {
  const id = useId();
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <Input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(surface, "px-2")}
      />
    </ControlRow>
  );
}

function TextareaField({ label, hint, value, onValueChange }: FieldProps<"textarea">) {
  const id = useId();
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <Textarea
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(surface, "h-auto min-h-16 px-2 py-1.5")}
      />
    </ControlRow>
  );
}

function NumberField({ label, hint, min, max, value, onValueChange }: FieldProps<"number">) {
  const id = useId();
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <Input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(surface, "px-2")}
      />
    </ControlRow>
  );
}

function IconField({ label, hint, value, onValueChange }: FieldProps<"icon">) {
  const id = useId();
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <IconPicker id={id} label={label} value={value} onValueChange={onValueChange} />
    </ControlRow>
  );
}

// Every option is in sight, until there are more words than fit well.
function SelectField({ label, hint, options, value, onValueChange }: FieldProps<"select">) {
  const id = useId();
  const choices = options.map((option) => ({
    value: option,
    label: option[0].toUpperCase() + option.slice(1),
  }));
  const control = { label, options: choices, value, onValueChange };
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      {options.length > 3 ? <SelectInput id={id} {...control} /> : <Segmented {...control} />}
    </ControlRow>
  );
}

function BooleanField({ label, hint, value, onValueChange }: FieldProps<"boolean">) {
  const id = useId();
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <span className="flex h-7 items-center">
        <Switch id={id} size="sm" checked={value} onCheckedChange={(isOn) => onValueChange(isOn)} />
      </span>
    </ControlRow>
  );
}

// One of the element's parts, by what it's called, like the tab that's shown.
function PartField({ label, hint, parts, value, onValueChange }: FieldProps<"part">) {
  const id = useId();
  const options = parts.map(({ id, type, props }, index) => ({
    value: id,
    label:
      typeof props.label === "string" && props.label
        ? props.label
        : `${elements.find(({ key }) => key === type)?.label ?? type} ${index + 1}`,
  }));
  const active = parts.some(({ id }) => id === value) ? value : (parts[0]?.id ?? "");
  return (
    <ControlRow label={label} htmlFor={id} hint={hint}>
      <SelectInput
        id={id}
        label={label}
        options={options}
        value={active}
        onValueChange={onValueChange}
      />
    </ControlRow>
  );
}

const fields: FieldComponents = {
  boolean: BooleanField,
  part: PartField,
  icon: IconField,
  text: TextField,
  textarea: TextareaField,
  number: NumberField,
  select: SelectField,
};

export { fields };
