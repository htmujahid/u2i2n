import type { PropSchema, PropValues } from "./element-props.ts";

type ElementDefinition<
  Key extends string = string,
  Schema extends PropSchema = PropSchema,
  Tag extends string = string,
> = {
  key: Key;
  label: string;
  // The heading it sits under in the toolbox. Without one, it isn't there.
  group?: string;
  // What kind of element it is, like "container". What a tag means is up to the app.
  tags: readonly Tag[];
  // The props people can edit in the inspector.
  props: Schema;
  defaultProps: NoInfer<PropValues<Schema>>;
  // Which elements can go inside, besides its own parts.
  canContain?: (element: ElementDefinition) => boolean;
  // The only element it can be in, for a part like a card's header. Or the only ones, for a part that
  // several share, like the item of a menu.
  parent?: string | readonly string[];
};

const defineElement = <
  const Key extends string,
  const Schema extends PropSchema,
  const Tag extends string,
>(
  element: ElementDefinition<Key, Schema, Tag>,
) => element;

const isPartOf = ({ parent = [] }: ElementDefinition, key?: string) =>
  [parent].flat().some((other) => other === key);

export { defineElement, isPartOf, type ElementDefinition };
