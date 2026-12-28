import { definePrimitive } from "@ui-sdk/core";
import { createParts } from "@ui-sdk/react/primitive";
import { cn } from "cn";
import type { ComponentProps } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

const headingPrimitive = definePrimitive({
  name: "heading",
  options: { level: "string" },
  state: ({ level = "h2" }: { level?: HeadingLevel }) => ({ level }),
  sync: ({ level = "h2" }) => ({ level }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot<object, { level: HeadingLevel }>({ state: ({ level }) => ({ level }) }),
  }),
  agent: { actions: [] },
});

const { Root } = createParts(headingPrimitive, { root: "h2" });

const sizes: Record<HeadingLevel, string> = {
  h1: "text-4xl font-bold",
  h2: "text-3xl font-semibold",
  h3: "text-2xl font-semibold",
  h4: "text-xl font-semibold",
};

type HeadingProps = Omit<ComponentProps<typeof Root>, "render" | "className"> & {
  className?: string;
};

function Heading({ level = "h2", className, ...props }: HeadingProps) {
  return (
    <Root
      {...props}
      level={level}
      className={cn("tracking-tight text-balance", sizes[level], className)}
      render={(props, { level: Tag }) => <Tag {...props} />}
    />
  );
}

export { Heading, type HeadingLevel };
