import {
  AlignCenterHorizontalIcon,
  AlignCenterVerticalIcon,
  AlignEndHorizontalIcon,
  AlignEndVerticalIcon,
  AlignHorizontalJustifyCenterIcon,
  AlignHorizontalJustifyEndIcon,
  AlignHorizontalJustifyStartIcon,
  AlignHorizontalSpaceBetweenIcon,
  AlignStartHorizontalIcon,
  AlignStartVerticalIcon,
  AlignVerticalJustifyCenterIcon,
  AlignVerticalJustifyEndIcon,
  AlignVerticalJustifyStartIcon,
  AlignVerticalSpaceBetweenIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  StretchHorizontalIcon,
  StretchVerticalIcon,
} from "lucide-react";
import { Segmented } from "../controls/segmented.tsx";
import { SelectInput } from "../controls/select-input.tsx";
import { LengthRow, SegmentedRow, StyleRow } from "./style-rows.tsx";
import { useStyles } from "./use-styles.ts";

const directions = [
  { value: "row", label: "Row", icon: ArrowRightIcon },
  { value: "column", label: "Column", icon: ArrowDownIcon },
];

const counts = [1, 2, 3, 4, 5, 6].map((count) => ({ value: String(count), label: String(count) }));

const equal = "minmax(0, 1fr)";

const toColumns = (count: string) => count && `repeat(${count}, ${equal})`;

const toRows = (count: string) => count && `repeat(${count}, auto)`;

// A grid fills a number of columns row by row, or a number of rows column by column.
function GridRows() {
  const { styles, computed, choicesFor, set } = useStyles();
  const isColumn = computed("gridAutoFlow").startsWith("column");
  const template = isColumn ? "gridTemplateRows" : "gridTemplateColumns";
  const label = isColumn ? "Rows" : "Columns";
  const count = String(computed(template).split(" ").length);

  // Turning it keeps the number, so three columns become three rows.
  const turn = (direction: string) =>
    set(
      direction === "column"
        ? {
            gridAutoFlow: "column",
            gridAutoColumns: equal,
            gridTemplateRows: toRows(count),
            // Not empty, as that would bring back the columns the element starts with.
            gridTemplateColumns: "none",
          }
        : {
            gridAutoFlow: "",
            gridAutoColumns: "",
            gridTemplateRows: "",
            gridTemplateColumns: toColumns(count),
          },
    );

  return (
    <>
      <StyleRow label="Direction" properties={["gridAutoFlow"]} onReset={() => turn("row")}>
        <Segmented
          label="Direction"
          options={directions}
          value={isColumn ? "column" : "row"}
          isDefault={!styles.gridAutoFlow}
          onValueChange={turn}
        />
      </StyleRow>
      <StyleRow label={label} properties={[template]}>
        <SelectInput
          label={label}
          options={choicesFor(template, counts)}
          value={styles[template] ? count : ""}
          isDefault={!styles[template]}
          onValueChange={(next) => set({ [template]: isColumn ? toRows(next) : toColumns(next) })}
        />
      </StyleRow>
    </>
  );
}

function LayoutStyles() {
  const { computed } = useStyles();
  const isFlex = computed("display").endsWith("flex");
  const isGrid = computed("display").endsWith("grid");
  // Things in a grid are aligned up and down, as they are in a row.
  const isColumn = isFlex && computed("flexDirection").startsWith("column");

  return (
    <>
      <SegmentedRow
        label="Display"
        property="display"
        options={[
          { value: "block", label: "Block" },
          { value: "flex", label: "Flex" },
          { value: "grid", label: "Grid" },
        ]}
      />
      {isFlex && (
        <>
          <SegmentedRow label="Direction" property="flexDirection" options={directions} />
          <SegmentedRow
            label="Justify"
            property="justifyContent"
            aliases={{ normal: "flex-start", start: "flex-start", end: "flex-end" }}
            options={[
              {
                value: "flex-start",
                label: "Start",
                icon: isColumn ? AlignVerticalJustifyStartIcon : AlignHorizontalJustifyStartIcon,
              },
              {
                value: "center",
                label: "Center",
                icon: isColumn ? AlignVerticalJustifyCenterIcon : AlignHorizontalJustifyCenterIcon,
              },
              {
                value: "flex-end",
                label: "End",
                icon: isColumn ? AlignVerticalJustifyEndIcon : AlignHorizontalJustifyEndIcon,
              },
              {
                value: "space-between",
                label: "Space between",
                icon: isColumn ? AlignVerticalSpaceBetweenIcon : AlignHorizontalSpaceBetweenIcon,
              },
            ]}
          />
        </>
      )}
      {isGrid && <GridRows />}
      {(isFlex || isGrid) && (
        <SegmentedRow
          label="Align"
          property="alignItems"
          aliases={{ normal: "stretch", start: "flex-start", end: "flex-end" }}
          options={[
            {
              value: "flex-start",
              label: "Start",
              icon: isColumn ? AlignStartVerticalIcon : AlignStartHorizontalIcon,
            },
            {
              value: "center",
              label: "Center",
              icon: isColumn ? AlignCenterVerticalIcon : AlignCenterHorizontalIcon,
            },
            {
              value: "flex-end",
              label: "End",
              icon: isColumn ? AlignEndVerticalIcon : AlignEndHorizontalIcon,
            },
            {
              value: "stretch",
              label: "Stretch",
              icon: isColumn ? StretchHorizontalIcon : StretchVerticalIcon,
            },
          ]}
        />
      )}
      {isFlex && (
        <SegmentedRow
          label="Wrap"
          property="flexWrap"
          options={[
            { value: "nowrap", label: "No" },
            { value: "wrap", label: "Yes" },
          ]}
        />
      )}
      {(isFlex || isGrid) && <LengthRow label="Gap" property="gap" />}
    </>
  );
}

export { LayoutStyles };
