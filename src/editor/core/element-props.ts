import type { StyleValues } from "./element-styles.ts";

// `group` is the heading the prop sits under in the inspector.
// `hint` is shown under the field.
type BaseProp = { label: string; group: string; hint?: string };

type TextProp = BaseProp & { type: "text"; placeholder?: string };

type TextareaProp = BaseProp & { type: "textarea" };

// Kept as text, like the others.
type NumberProp = BaseProp & { type: "number"; min?: number; max?: number };

// The name of an icon. Which ones there are is up to the app.
type IconProp = BaseProp & { type: "icon" };

type SelectProp = BaseProp & { type: "select"; options: readonly string[] };

// On or off. The parts in `shows` are only shown while it's on, like the content of a dialog.
type BooleanProp = BaseProp & { type: "boolean"; shows?: string };

// One of the node's own parts by its id, like the tab that's shown. Empty is the first one.
// `of` is the key of those parts, and `perView` the name of the prop with how many are shown.
type PartProp = BaseProp & { type: "part"; of: string; perView?: string };

type ElementProp =
  | TextProp
  | TextareaProp
  | NumberProp
  | IconProp
  | SelectProp
  | BooleanProp
  | PartProp;

type PropSchema = Record<string, ElementProp>;

// What a view gets for a schema: a string, one of the options, or true or false. Every element takes a `style`
// too, as in React, so it isn't in the schema.
type PropValues<Schema extends PropSchema = PropSchema> = { style?: StyleValues } & {
  -readonly [Name in keyof Schema]: string extends Name
    ? string | boolean | StyleValues | undefined
    : Schema[Name] extends BooleanProp
      ? boolean
      : Schema[Name] extends { options: readonly (infer Option)[] }
        ? Option
        : string;
};

// Styles are merged one by one, so a change to one keeps the others. An empty one is taken off.
const mergeProps = (props: PropValues, next: PropValues = {}): PropValues => {
  const merged = { ...props, ...next };
  if (!props.style && !next.style) return merged;
  const styles = Object.entries({ ...props.style, ...next.style });
  return { ...merged, style: Object.fromEntries(styles.filter(([, value]) => value)) };
};

export { mergeProps, type ElementProp, type PropSchema, type PropValues };
