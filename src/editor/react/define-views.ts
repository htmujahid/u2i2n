import type { ComponentType, ReactNode } from "react";
import type { ElementDefinition, NodeTemplate, PropValues } from "../core/index.ts";

type ElementViewProps<Element extends ElementDefinition = ElementDefinition> = {
  props: PropValues<Element["props"]>;
  // Goes on the outermost tag, so the editor can find the element. It has the `style` prop too.
  attributes: Record<string, unknown>;
  // The nodes inside, for an element that can contain others.
  children?: ReactNode;
};

type ElementView = ComponentType<ElementViewProps>;

// A view inside another, with the props that differ from the element's defaults.
type ViewTree<Element extends ElementDefinition, Elements extends ElementDefinition> = {
  view: ComponentType<ElementViewProps<Element>>;
  props?: Partial<PropValues<Element["props"]>>;
  children?: readonly AnyViewTree<Elements>[];
};

type AnyViewTree<Elements extends ElementDefinition> = {
  [Element in Elements as Element["key"]]: ViewTree<Element, Elements>;
}[Elements["key"]];

// `children` is what the element is made of when it's added. With `repeats`, there can be any number
// of a part, like a tab. The others are there once, like a card's header.
type ViewDefinitions<Elements extends ElementDefinition> = {
  [Element in Elements as Element["key"]]: Omit<ViewTree<Element, Elements>, "props"> & {
    repeats?: boolean;
  };
};

type LooseViewTree = {
  view: ElementView;
  props?: PropValues;
  children?: readonly LooseViewTree[];
};

type LooseDefinition = LooseViewTree & { repeats?: boolean };

type ElementViews = {
  components: Record<string, ElementView>;
  defaultChildren: Record<string, readonly NodeTemplate[]>;
  repeats: readonly string[];
};

// `elements` is only there for its types: every element needs a view that takes its props.
const defineViews = <const Elements extends readonly ElementDefinition[]>(
  _elements: Elements,
  definitions: NoInfer<ViewDefinitions<Elements[number]>>,
): ElementViews => {
  const entries = Object.entries(definitions as unknown as Record<string, LooseDefinition>);
  const types = new Map<ElementView, string>();
  for (const [type, { view }] of entries) {
    if (types.has(view)) {
      throw new Error(`"${types.get(view)}" and "${type}" need a view of their own.`);
    }
    types.set(view, type);
  }

  // The editor works with element keys, so it doesn't need to know the views.
  const toTemplate = ({ view, props, children }: LooseViewTree): NodeTemplate => {
    const type = types.get(view);
    if (!type) throw new Error(`${view.displayName ?? view.name} isn't the view of an element.`);
    return { type, props, children: children?.map(toTemplate) };
  };

  return {
    components: Object.fromEntries(entries.map(([type, { view }]) => [type, view])),
    defaultChildren: Object.fromEntries(
      entries.map(([type, { children = [] }]) => [type, children.map(toTemplate)]),
    ),
    repeats: entries.filter(([, { repeats }]) => repeats).map(([type]) => type),
  };
};

export { defineViews, type ElementView, type ElementViewProps, type ElementViews };
