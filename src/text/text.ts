import { definePrimitive } from "@ui-sdk/core";

type TextTag = "p" | "span" | "h1" | "h2" | "h3";

const text = definePrimitive({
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

export { text, type TextTag };
