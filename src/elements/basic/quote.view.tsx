import type { ElementViewProps } from "@/editor/react/index.ts";
import type { quote } from "./quote.ts";

function QuoteView({ props, attributes }: ElementViewProps<typeof quote>) {
  return (
    <figure {...attributes} className="flex flex-col gap-2 border-s-2 ps-4">
      <blockquote className="whitespace-pre-line italic">“{props.text}”</blockquote>
      {props.author && (
        <figcaption className="text-xs text-muted-foreground">{props.author}</figcaption>
      )}
    </figure>
  );
}

export { QuoteView };
