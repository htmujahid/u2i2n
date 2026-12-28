import { usePreference } from "@ui-sdk/react/preferences";
import { createContext, useContext } from "react";
import { colorScheme } from "@/color-scheme.ts";
import type { StyleProperty, StyleValues } from "@/editor/core/index.ts";
import { useComputedStyle, useElement, useNode } from "@/editor/react/index.ts";
import { stylesFor } from "./styles-by-tag.ts";

// Browsers give a line height in pixels, and people think of it as a multiple of the font size.
const toMultiple = (lineHeight: string, fontSize: string) => {
  const multiple = parseFloat(lineHeight) / parseFloat(fontSize);
  return Number.isNaN(multiple) ? lineHeight : String(multiple);
};

type StyleChoice = { value: string; label: string };

// The styles of the selected node, next to how it looks and the ones its element's tags allow.
const useNodeStyles = () => {
  const { type = "", props, setProps } = useNode();
  const styles: StyleValues = props.style ?? {};
  const element = useElement(type);
  const { resolved } = usePreference(colorScheme);
  const computed = useComputedStyle(resolved);
  const defaults: StyleValues = element?.defaultProps.style ?? {};
  const allowed = stylesFor(element?.tags);

  return {
    styles,
    allowed,
    isAllowed: (property: StyleProperty) => allowed.includes(property),
    isChanged: (property: StyleProperty) => styles[property] !== defaults[property],
    // What a select offers. An element with a style of its own already starts on one of the options,
    // so "Default" would be the same one twice.
    choicesFor: (property: StyleProperty, options: readonly StyleChoice[]) =>
      styles[property] && defaults[property]
        ? options
        : [{ value: "", label: "Default" }, ...options],
    computed: (property: StyleProperty) => {
      if (property === "lineHeight") return toMultiple(computed(property), computed("fontSize"));
      return computed(property);
    },
    // Nothing means back to what the element starts with.
    set: (next: StyleValues) =>
      setProps({
        style: Object.fromEntries(
          Object.entries(next).map(([property, value]) => [
            property,
            value || defaults[property as StyleProperty],
          ]),
        ),
      }),
  };
};

const StylesContext = createContext<ReturnType<typeof useNodeStyles> | null>(null);

const useStyles = () => {
  const styles = useContext(StylesContext);
  if (!styles) throw new Error("The style controls need a StylePanel around them.");
  return styles;
};

export { StylesContext, useNodeStyles, useStyles, type StyleChoice };
