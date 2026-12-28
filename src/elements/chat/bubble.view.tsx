import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type { bubble, bubbleReactions } from "./bubble.ts";

function BubbleView({ props, attributes, children }: ElementViewProps<typeof bubble>) {
  return (
    <Bubble {...attributes} variant={props.variant} align={props.align}>
      {children}
    </Bubble>
  );
}

function BubbleReactionsView({ props, attributes }: ElementViewProps<typeof bubbleReactions>) {
  return (
    <BubbleReactions {...attributes} side={props.side} align={props.align}>
      <PartText>{props.text}</PartText>
    </BubbleReactions>
  );
}

const BubbleContentView = viewOfText(BubbleContent);
const BubbleGroupView = viewOfGroup(BubbleGroup);

export { BubbleContentView, BubbleGroupView, BubbleReactionsView, BubbleView };
