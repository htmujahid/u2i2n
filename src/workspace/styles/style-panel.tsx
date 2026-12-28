import type { ComponentType } from "react";
import type { StyleProperty } from "@/editor/core/index.ts";
import { InspectorSection } from "../inspector-section.tsx";
import { BackgroundStyles } from "./background-styles.tsx";
import { BorderStyles } from "./border-styles.tsx";
import { EffectStyles } from "./effect-styles.tsx";
import { LayoutStyles } from "./layout-styles.tsx";
import { PositionStyles } from "./position-styles.tsx";
import { SizeStyles } from "./size-styles.tsx";
import { SpacingStyles } from "./spacing-styles.tsx";
import { TextStyles } from "./text-styles.tsx";
import { StylesContext, useNodeStyles } from "./use-styles.ts";

type Section = { label: string; matches: RegExp; Styles: ComponentType };

// Each property belongs to the first section it matches.
const sections: Section[] = [
  {
    label: "Layout",
    matches: /^(display|flexDirection|flexWrap|alignItems|justifyContent|grid|gap)/,
    Styles: LayoutStyles,
  },
  { label: "Spacing", matches: /^(margin|padding)/, Styles: SpacingStyles },
  {
    label: "Size",
    matches: /^(width|height|min|max|alignSelf|flexGrow|overflow|aspectRatio|object)/,
    Styles: SizeStyles,
  },
  {
    label: "Position",
    matches: /^(position|top|right|bottom|left|zIndex)/,
    Styles: PositionStyles,
  },
  { label: "Text", matches: /^(font|line|letter|word|text|color)/, Styles: TextStyles },
  { label: "Background", matches: /^background/, Styles: BackgroundStyles },
  { label: "Border", matches: /^border/, Styles: BorderStyles },
  { label: "Effects", matches: /^(boxShadow|opacity)/, Styles: EffectStyles },
];

const sectionOf = (property: StyleProperty) =>
  sections.find(({ matches }) => matches.test(property));

function StylePanel() {
  const styles = useNodeStyles();
  const { allowed } = styles;
  if (allowed.length === 0) return null;

  const shown = sections.filter((section) => allowed.some((name) => sectionOf(name) === section));
  const isChanged = (section: Section) =>
    allowed.some((name) => sectionOf(name) === section && styles.isChanged(name));

  return (
    <StylesContext value={styles}>
      {shown.map((section) => (
        <InspectorSection key={section.label} label={section.label} isChanged={isChanged(section)}>
          <section.Styles />
        </InspectorSection>
      ))}
    </StylesContext>
  );
}

export { StylePanel };
