import type { StyleProperty } from "@/editor/core/index.ts";
import type { ElementTag } from "@/elements/tags.ts";

type Styles = readonly StyleProperty[];

const layout = [
  "display",
  "flexDirection",
  "flexWrap",
  "alignItems",
  "justifyContent",
  "gridAutoFlow",
  "gridAutoColumns",
  "gridTemplateColumns",
  "gridTemplateRows",
  "gap",
] as const satisfies Styles;

const spacing = [
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
] as const satisfies Styles;

const size = [
  "width",
  "height",
  "minWidth",
  "maxWidth",
  "minHeight",
  "maxHeight",
  "alignSelf",
  "flexGrow",
  "overflow",
] as const satisfies Styles;

const position = ["position", "top", "right", "bottom", "left", "zIndex"] as const satisfies Styles;

const typography = [
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "textAlign",
  "textTransform",
  "fontStyle",
  "textDecorationLine",
  "textDecorationStyle",
  "textDecorationColor",
  "textDecorationThickness",
  "textUnderlineOffset",
  "wordSpacing",
  "textIndent",
  "fontVariantCaps",
  "fontVariantNumeric",
  "textWrap",
  "textOverflow",
  "color",
] as const satisfies Styles;

const background = [
  "backgroundColor",
  "backgroundImage",
  "backgroundSize",
  "backgroundPosition",
] as const satisfies Styles;

// Each side and corner by itself, as React can't mix them with `borderWidth` and `borderRadius`.
const border = [
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius",
  "borderStyle",
  "borderColor",
] as const satisfies Styles;

const effects = ["boxShadow", "opacity"] as const satisfies Styles;

// What every element can have.
const common: Styles = [...spacing, ...size, ...position, ...background, ...border, ...effects];

const stylesByTag: Record<ElementTag, Styles> = {
  // It fills the device, so it has no size or position of its own.
  page: [...layout, ...spacing, ...typography, ...background, ...border],
  container: [...common, ...layout, ...typography],
  text: [...common, ...typography],
  button: [...common, ...typography],
  label: [...common, ...typography],
  image: [...common, "aspectRatio", "objectFit", "objectPosition"],
  // Its parts have a text size of their own.
  control: [...common, "fontFamily", "color"],
  shape: common,
  icon: [...common, "color"],
};

// An element with more tags gets the styles of each.
const stylesFor = (tags: readonly string[] = []): Styles => [
  ...new Set(tags.flatMap((tag) => stylesByTag[tag as ElementTag] ?? [])),
];

export { stylesFor };
