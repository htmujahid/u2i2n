import { cn } from "cn";
import { CheckIcon } from "lucide-react";
import { createContext, useContext } from "react";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type { list, listItem } from "./list.ts";

const HasChecksContext = createContext(false);

function ListView({ props, attributes, children }: ElementViewProps<typeof list>) {
  const Tag = props.marker === "numbers" ? "ol" : "ul";
  return (
    <Tag
      {...attributes}
      className={cn(
        "flex flex-col gap-1.5 ps-5",
        props.marker === "bullets" && "list-disc",
        props.marker === "numbers" && "list-decimal",
      )}
    >
      <HasChecksContext value={props.marker === "checks"}>{children}</HasChecksContext>
    </Tag>
  );
}

function ListItemView({ props, attributes, children }: ElementViewProps<typeof listItem>) {
  return (
    <li {...attributes}>
      {useContext(HasChecksContext) && (
        <CheckIcon aria-hidden className="absolute -start-5 top-0 h-lh w-4" />
      )}
      <PartText>{props.text}</PartText>
      {children}
    </li>
  );
}

export { ListItemView, ListView };
