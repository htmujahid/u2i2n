import type { ComponentProps } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { shownParts } from "@/editor/core/index.ts";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { ButtonLabel } from "../button-label.tsx";
import { PartText } from "../part-text.tsx";
import { ParentContext, usePartIndex } from "../parts.ts";
import type { tabs, tabsContent, tabsList, tabsTrigger } from "./tabs.ts";

// A trigger and its content are at the same place among their own kind.
const valueOf = (index: number) => `tab-${index}`;

function TabsView({ props, attributes, children }: ElementViewProps<typeof tabs>) {
  const { node } = useViewState();
  const contents = node.children.filter(({ type }) => type === "tabs-content");
  const [shown] = shownParts(node, "tabs-content", props.active);
  const active = valueOf(Math.max(contents.indexOf(shown), 0));
  return (
    <Tabs
      // Starts over when the inspector changes the active one.
      key={active}
      {...attributes}
      defaultValue={active}
      orientation={props.orientation}
    >
      <ParentContext value={node}>{children}</ParentContext>
    </Tabs>
  );
}

function TabsListView({ props, attributes, children }: ElementViewProps<typeof tabsList>) {
  return (
    <TabsList {...(attributes as Partial<ComponentProps<typeof TabsList>>)} variant={props.variant}>
      {children}
    </TabsList>
  );
}

function TabsTriggerView({ props, attributes }: ElementViewProps<typeof tabsTrigger>) {
  return (
    <TabsTrigger
      {...(attributes as Partial<ComponentProps<typeof TabsTrigger>>)}
      value={valueOf(usePartIndex())}
    >
      <ButtonLabel {...props} label={props.text} />
    </TabsTrigger>
  );
}

function TabsContentView({ props, attributes, children }: ElementViewProps<typeof tabsContent>) {
  return (
    <TabsContent
      {...(attributes as Partial<ComponentProps<typeof TabsContent>>)}
      value={valueOf(usePartIndex())}
    >
      <PartText>{props.text}</PartText>
      {children}
    </TabsContent>
  );
}

export { TabsContentView, TabsListView, TabsTriggerView, TabsView };
