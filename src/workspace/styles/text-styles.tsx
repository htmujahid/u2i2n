import {
  AlignCenterIcon,
  AlignJustifyIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  CaseLowerIcon,
  CaseSensitiveIcon,
  CaseUpperIcon,
  ItalicIcon,
  RemoveFormattingIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from "lucide-react";
import type { StyleValues } from "@/editor/core/index.ts";
import { Toggles } from "../controls/segmented.tsx";
import { SelectInput } from "../controls/select-input.tsx";
import { MoreRows } from "./more-rows.tsx";
import { ColorRow, FontRow, LengthRow, SegmentedRow, SelectRow, StyleRow } from "./style-rows.tsx";
import { useStyles } from "./use-styles.ts";

const weights = [
  { value: "100", label: "Thin" },
  { value: "200", label: "Extra light" },
  { value: "300", label: "Light" },
  { value: "400", label: "Regular" },
  { value: "500", label: "Medium" },
  { value: "600", label: "Semibold" },
  { value: "700", label: "Bold" },
  { value: "800", label: "Extra bold" },
  { value: "900", label: "Black" },
];

const formats = [
  { value: "bold", label: "Bold", icon: BoldIcon },
  { value: "italic", label: "Italic", icon: ItalicIcon },
  { value: "underline", label: "Underline", icon: UnderlineIcon },
  { value: "line-through", label: "Strikethrough", icon: StrikethroughIcon },
];

// Any number of these at once. The two lines are one property in CSS.
function FormatRow() {
  const { computed, set } = useStyles();
  const lines = computed("textDecorationLine")
    .split(" ")
    .filter((line) => line !== "none");
  const values = [
    ...(Number(computed("fontWeight")) >= 600 ? ["bold"] : []),
    ...(computed("fontStyle") === "italic" ? ["italic"] : []),
    ...lines,
  ];

  const toggle = (format: string, isOn: boolean) => {
    if (format === "bold") return set({ fontWeight: isOn ? "700" : "400" });
    if (format === "italic") return set({ fontStyle: isOn ? "italic" : "normal" });
    const next = isOn ? [...lines, format] : lines.filter((line) => line !== format);
    set({ textDecorationLine: next.join(" ") || "none" });
  };

  return (
    // The weight has a row of its own to reset it.
    <StyleRow label="Format" properties={["fontStyle", "textDecorationLine"]}>
      <Toggles label="Format" options={formats} values={values} onToggle={toggle} />
    </StyleRow>
  );
}

// How an underline or strikethrough looks, once there is one.
function LineRows() {
  const { computed } = useStyles();
  const line = computed("textDecorationLine");
  if (!line || line === "none") return null;
  return (
    <>
      <SelectRow
        label="Line style"
        property="textDecorationStyle"
        options={[
          { value: "solid", label: "Solid" },
          { value: "double", label: "Double" },
          { value: "dotted", label: "Dotted" },
          { value: "dashed", label: "Dashed" },
          { value: "wavy", label: "Wavy" },
        ]}
      />
      <ColorRow label="Line color" property="textDecorationColor" />
      <LengthRow label="Thickness" property="textDecorationThickness" units={["px", "em"]} />
      {line.includes("underline") && (
        <LengthRow label="Distance" property="textUnderlineOffset" units={["px", "em"]} />
      )}
    </>
  );
}

// Cutting a line off takes three properties, so they're set together.
const wraps: { value: string; label: string; styles: StyleValues }[] = [
  { value: "wrap", label: "Wrap", styles: { textWrap: "wrap" } },
  { value: "balance", label: "Wrap, even lines", styles: { textWrap: "balance" } },
  { value: "pretty", label: "Wrap, no lone words", styles: { textWrap: "pretty" } },
  { value: "nowrap", label: "One line", styles: { textWrap: "nowrap" } },
  {
    value: "ellipsis",
    label: "One line, cut off with …",
    styles: { textWrap: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  },
];

function WrapRow() {
  const { styles, set } = useStyles();
  const isCutOff = styles.textOverflow === "ellipsis";
  const value = isCutOff ? "ellipsis" : (styles.textWrap ?? "");
  const clear: StyleValues = isCutOff
    ? { textWrap: "", textOverflow: "", overflow: "" }
    : { textWrap: "" };
  return (
    <StyleRow
      label="Long text"
      properties={["textWrap", "textOverflow"]}
      onReset={() => set(clear)}
    >
      <SelectInput
        label="Long text"
        options={[{ value: "", label: "Default" }, ...wraps]}
        value={value}
        isDefault={!value}
        onValueChange={(next) =>
          set({ ...clear, ...wraps.find(({ value }) => value === next)?.styles })
        }
      />
    </StyleRow>
  );
}

function TextStyles() {
  const { isAllowed } = useStyles();
  return (
    <>
      <FontRow label="Font" property="fontFamily" />
      <LengthRow label="Font size" property="fontSize" units={["px", "rem"]} />
      <SelectRow label="Weight" property="fontWeight" options={weights} />
      <FormatRow />
      {isAllowed("textDecorationLine") && <LineRows />}
      <ColorRow label="Color" property="color" />
      <SegmentedRow
        label="Text align"
        property="textAlign"
        aliases={{ start: "left", end: "right" }}
        options={[
          { value: "left", label: "Left", icon: AlignLeftIcon },
          { value: "center", label: "Center", icon: AlignCenterIcon },
          { value: "right", label: "Right", icon: AlignRightIcon },
          { value: "justify", label: "Justify", icon: AlignJustifyIcon },
        ]}
      />
      <LengthRow label="Line height" property="lineHeight" units={["", "px"]} defaultUnit="" />
      <LengthRow label="Letters" property="letterSpacing" units={["px", "em"]} />
      <SegmentedRow
        label="Case"
        property="textTransform"
        options={[
          { value: "none", label: "As typed", icon: RemoveFormattingIcon },
          { value: "uppercase", label: "Uppercase", icon: CaseUpperIcon },
          { value: "lowercase", label: "Lowercase", icon: CaseLowerIcon },
          { value: "capitalize", label: "Capitalize", icon: CaseSensitiveIcon },
        ]}
      />
      {isAllowed("textIndent") && (
        <MoreRows
          properties={[
            "wordSpacing",
            "textIndent",
            "fontVariantCaps",
            "fontVariantNumeric",
            "textWrap",
          ]}
        >
          <LengthRow label="Words" property="wordSpacing" units={["px", "em"]} />
          <LengthRow label="Indent" property="textIndent" units={["px", "em", "%"]} />
          <SegmentedRow
            label="Capitals"
            property="fontVariantCaps"
            options={[
              { value: "normal", label: "Normal" },
              { value: "small-caps", label: "Small" },
            ]}
          />
          <SelectRow
            label="Numbers"
            property="fontVariantNumeric"
            options={[
              { value: "tabular-nums", label: "Same width" },
              { value: "oldstyle-nums", label: "Old style" },
              { value: "slashed-zero", label: "Slashed zero" },
              { value: "diagonal-fractions", label: "Fractions" },
            ]}
          />
          <WrapRow />
        </MoreRows>
      )}
    </>
  );
}

export { TextStyles };
