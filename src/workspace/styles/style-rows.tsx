import type { ReactNode } from "react";
import type { StyleProperty } from "@/editor/core/index.ts";
import { ColorInput } from "../controls/color-input.tsx";
import { ControlRow } from "../controls/control-row.tsx";
import { FontInput } from "../controls/font-input.tsx";
import { LengthInput } from "../controls/length-input.tsx";
import { Segmented, type SegmentedOption } from "../controls/segmented.tsx";
import { SelectInput } from "../controls/select-input.tsx";
import { useStyles, type StyleChoice } from "./use-styles.ts";

// Shown only when the element allows one of the properties.
type StyleRowProps = {
  label: string;
  properties: readonly StyleProperty[];
  // For when more than these properties has to go back.
  onReset?: () => void;
  children: ReactNode;
};

function StyleRow({ label, properties, onReset, children }: StyleRowProps) {
  const { isAllowed, isChanged, set } = useStyles();
  const allowed = properties.filter(isAllowed);
  if (allowed.length === 0) return null;
  const reset = () => set(Object.fromEntries(allowed.map((property) => [property, ""])));
  return (
    <ControlRow label={label} onReset={allowed.some(isChanged) ? (onReset ?? reset) : undefined}>
      {children}
    </ControlRow>
  );
}

type RowProps = { label: string; property: StyleProperty };

type LengthProps = RowProps & {
  prefix?: string;
  units?: readonly string[];
  keywords?: readonly string[];
  defaultUnit?: string;
};

function StyleLength(props: LengthProps) {
  const { property } = props;
  const { isAllowed, styles, computed, set } = useStyles();
  if (!isAllowed(property)) return null;
  return (
    <LengthInput
      {...props}
      value={styles[property] ?? ""}
      computed={computed(property)}
      onValueChange={(value) => set({ [property]: value })}
    />
  );
}

function LengthRow(props: LengthProps) {
  return (
    <StyleRow label={props.label} properties={[props.property]}>
      <StyleLength {...props} />
    </StyleRow>
  );
}

type SegmentedRowProps = RowProps & {
  options: readonly SegmentedOption[];
  // Computed values that mean the same as an option, like `normal`.
  aliases?: Record<string, string>;
};

function SegmentedRow({ label, property, options, aliases = {} }: SegmentedRowProps) {
  const { styles, computed, set } = useStyles();
  const current = styles[property] ?? computed(property);
  return (
    <StyleRow label={label} properties={[property]}>
      <Segmented
        label={label}
        options={options}
        value={aliases[current] ?? current}
        isDefault={!styles[property]}
        deselectable
        onValueChange={(value) => set({ [property]: value })}
      />
    </StyleRow>
  );
}

type SelectRowProps = RowProps & { options: readonly StyleChoice[] };

function SelectRow({ label, property, options }: SelectRowProps) {
  const { styles, choicesFor, set } = useStyles();
  const value = styles[property] ?? "";
  return (
    <StyleRow label={label} properties={[property]}>
      <SelectInput
        label={label}
        options={choicesFor(property, options)}
        value={value}
        isDefault={!value}
        onValueChange={(value) => set({ [property]: value })}
      />
    </StyleRow>
  );
}

function ColorRow({ label, property }: RowProps) {
  const { styles, computed, set } = useStyles();
  return (
    <StyleRow label={label} properties={[property]}>
      <ColorInput
        label={label}
        value={styles[property] ?? ""}
        computed={computed(property)}
        onValueChange={(value) => set({ [property]: value })}
      />
    </StyleRow>
  );
}

function FontRow({ label, property }: RowProps) {
  const { styles, set } = useStyles();
  return (
    <StyleRow label={label} properties={[property]}>
      <FontInput
        label={label}
        value={styles[property] ?? ""}
        onValueChange={(value) => set({ [property]: value })}
      />
    </StyleRow>
  );
}

export { ColorRow, FontRow, LengthRow, SegmentedRow, SelectRow, StyleLength, StyleRow };
