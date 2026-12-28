import { BoxSides, type Side } from "../controls/box-sides.tsx";
import { LengthRow, SelectRow, StyleRow } from "./style-rows.tsx";
import { useStyles } from "./use-styles.ts";

const offsets = { Top: "top", Right: "right", Bottom: "bottom", Left: "left" } as const;

const offsetOf = (side: Side) => offsets[side];

function PositionStyles() {
  const { styles, computed, set } = useStyles();
  const isPlaced = computed("position") !== "static";
  return (
    <>
      <SelectRow
        label="Position"
        property="position"
        options={[
          { value: "static", label: "Static" },
          { value: "relative", label: "Relative" },
          { value: "absolute", label: "Absolute" },
          { value: "sticky", label: "Sticky" },
        ]}
      />
      {/* The rest does nothing to an element in its normal place. */}
      {isPlaced && (
        <>
          <StyleRow label="Offset" properties={Object.values(offsets)}>
            <BoxSides
              label="Offset"
              propertyOf={offsetOf}
              isOuter
              styles={styles}
              computed={computed}
              onStylesChange={set}
            />
          </StyleRow>
          <LengthRow label="Z-index" property="zIndex" units={[""]} defaultUnit="" />
        </>
      )}
    </>
  );
}

export { PositionStyles };
