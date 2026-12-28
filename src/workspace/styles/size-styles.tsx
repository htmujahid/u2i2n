import {
  AlignCenterVerticalIcon,
  AlignEndVerticalIcon,
  AlignStartVerticalIcon,
  StretchHorizontalIcon,
} from "lucide-react";
import { SegmentedRow, SelectRow, StyleLength, StyleRow } from "./style-rows.tsx";

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }));

function SizeStyles() {
  return (
    <>
      <StyleRow label="Size" properties={["width", "height"]}>
        <StyleLength label="Width" prefix="W" property="width" keywords={["auto", "fit-content"]} />
        <StyleLength label="Height" prefix="H" property="height" keywords={["auto"]} />
      </StyleRow>
      <StyleRow label="Min" properties={["minWidth", "minHeight"]}>
        <StyleLength label="Min width" prefix="W" property="minWidth" />
        <StyleLength label="Min height" prefix="H" property="minHeight" />
      </StyleRow>
      <StyleRow label="Max" properties={["maxWidth", "maxHeight"]}>
        <StyleLength label="Max width" prefix="W" property="maxWidth" keywords={["none"]} />
        <StyleLength label="Max height" prefix="H" property="maxHeight" keywords={["none"]} />
      </StyleRow>
      <SelectRow
        label="Ratio"
        property="aspectRatio"
        options={["1 / 1", "4 / 3", "3 / 2", "16 / 9", "21 / 9", "3 / 4"].map((value) => ({
          value,
          label: value.replaceAll(" ", "").replace("/", ":"),
        }))}
      />
      <SegmentedRow
        label="Fit"
        property="objectFit"
        options={toOptions(["cover", "contain", "fill"])}
      />
      <SelectRow
        label="Focus on"
        property="objectPosition"
        options={toOptions(["center", "top", "right", "bottom", "left"])}
      />
      <SegmentedRow
        label="Align self"
        property="alignSelf"
        aliases={{ start: "flex-start", end: "flex-end" }}
        options={[
          { value: "flex-start", label: "Start", icon: AlignStartVerticalIcon },
          { value: "center", label: "Center", icon: AlignCenterVerticalIcon },
          { value: "flex-end", label: "End", icon: AlignEndVerticalIcon },
          { value: "stretch", label: "Stretch", icon: StretchHorizontalIcon },
        ]}
      />
      <SegmentedRow
        label="Grow"
        property="flexGrow"
        options={[
          { value: "0", label: "No" },
          { value: "1", label: "Fill space" },
        ]}
      />
      <SelectRow
        label="Overflow"
        property="overflow"
        options={toOptions(["visible", "hidden", "auto"])}
      />
    </>
  );
}

export { SizeStyles };
