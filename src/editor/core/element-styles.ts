// A CSS property as JavaScript writes it, like `paddingTop`.
type StyleProperty = {
  [Name in keyof CSSStyleDeclaration]: CSSStyleDeclaration[Name] extends string ? Name : never;
}[keyof CSSStyleDeclaration] &
  string;

// Only what was set. Everything else keeps the look the component comes with.
type StyleValues = { [Property in StyleProperty]?: string };

export type { StyleProperty, StyleValues };
