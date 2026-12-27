"use client";

import { createParts } from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { text } from "./text.ts";

const { Root } = createParts(text, { root: "p" });

function Text(props: Omit<ComponentProps<typeof Root>, "render">) {
  return <Root {...props} render={(props, { tag: Tag }) => <Tag {...props} />} />;
}

export { Text };
export type { TextTag } from "./text.ts";
