import { BoxSides } from "../controls/box-sides.tsx";
import { useStyles } from "./use-styles.ts";

function SpacingStyles() {
  const { styles, computed, set } = useStyles();
  const shared = { styles, computed, onStylesChange: set };
  return (
    <BoxSides {...shared} label="Margin" propertyOf={(side) => `margin${side}`} isOuter>
      <BoxSides {...shared} label="Padding" propertyOf={(side) => `padding${side}`} startsLinked />
    </BoxSides>
  );
}

export { SpacingStyles };
