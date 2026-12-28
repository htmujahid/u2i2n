import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";

type TextTag = "p" | "span" | "h1" | "h2" | "h3";

const textPrimitive = definePrimitive({
  name: "text",
  options: { tag: "string" },
  state: ({ tag = "p" }: { tag?: TextTag }) => ({ tag }),
  sync: ({ tag = "p" }) => ({ tag }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<object, { tag: TextTag }>({ state: ({ tag }) => ({ tag }) }),
  }),
  agent: { actions: [] },
});

const { Root } = createParts(textPrimitive, { root: "p" });

type TextProps = Omit<ComponentProps<typeof Root>, "render">;

function Text(props: TextProps) {
  return <Root {...props} render={(props, { tag: Tag }) => <Tag {...props} />} />;
}

export { Text, type TextTag };
