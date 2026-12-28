import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ScanIcon,
  SquareDashedIcon,
} from "lucide-react";
import { EachLengthRow } from "./each-length-row.tsx";
import { ColorRow, SelectRow } from "./style-rows.tsx";

const corner = "inline-block size-2 border-current";

function BorderStyles() {
  return (
    <>
      <EachLengthRow
        label="Radius"
        shorthand="borderRadius"
        toggleLabel="Each corner"
        icon={ScanIcon}
        parts={[
          {
            label: "Top left radius",
            prefix: <span className={`${corner} rounded-tl-sm border-t border-l`} />,
            property: "borderTopLeftRadius",
          },
          {
            label: "Top right radius",
            prefix: <span className={`${corner} rounded-tr-sm border-t border-r`} />,
            property: "borderTopRightRadius",
          },
          {
            label: "Bottom left radius",
            prefix: <span className={`${corner} rounded-bl-sm border-b border-l`} />,
            property: "borderBottomLeftRadius",
          },
          {
            label: "Bottom right radius",
            prefix: <span className={`${corner} rounded-br-sm border-r border-b`} />,
            property: "borderBottomRightRadius",
          },
        ]}
      />
      <EachLengthRow
        label="Border"
        shorthand="borderWidth"
        toggleLabel="Each side"
        icon={SquareDashedIcon}
        units={["px"]}
        parts={[
          { label: "Top border", prefix: <ArrowUpIcon />, property: "borderTopWidth" },
          { label: "Right border", prefix: <ArrowRightIcon />, property: "borderRightWidth" },
          { label: "Bottom border", prefix: <ArrowDownIcon />, property: "borderBottomWidth" },
          { label: "Left border", prefix: <ArrowLeftIcon />, property: "borderLeftWidth" },
        ]}
      />
      <SelectRow
        label="Border style"
        property="borderStyle"
        options={[
          { value: "solid", label: "Solid" },
          { value: "dashed", label: "Dashed" },
          { value: "dotted", label: "Dotted" },
          { value: "double", label: "Double" },
        ]}
      />
      <ColorRow label="Border color" property="borderColor" />
    </>
  );
}

export { BorderStyles };
