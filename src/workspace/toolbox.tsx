import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { EditorToolboxItem } from "@/editor/react/index.ts";
import { elements } from "@/elements/index.ts";
import { views } from "@/elements/views.ts";
import { ElementIcon } from "./element-icon.tsx";
import { ElementThumbnail } from "./element-thumbnail.tsx";
import { InspectorSection, InspectorSections } from "./inspector-section.tsx";

// The body is always there, and parts like a card's header come with their element.
const items = elements.filter((element) => "group" in element && element.group);
const groups = [...new Set(items.map(({ group }) => group))].flatMap((group) => group ?? []);

type Item = (typeof items)[number];

const matches = ({ key, label, group }: Item, search: string) =>
  [key, label, group].some((text) => text?.toLowerCase().includes(search));

const isContainer = ({ tags }: Item) => tags.some((tag) => tag === "container");
const hasChildren = ({ key }: Item) => (views.defaultChildren[key] ?? []).length > 0;

function ToolboxTiles({ items }: { items: readonly Item[] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <EditorToolboxItem
          key={item.key}
          value={item.key}
          // The thumbnail can have a button in it, which another button can't contain.
          render={<div role="button" tabIndex={0} />}
          className="group/tile flex cursor-grab flex-col overflow-hidden border bg-background text-xs outline-none hover:border-foreground/30 hover:shadow-sm focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring active:cursor-grabbing data-drag-preview:rotate-2 data-drag-preview:border-blue-500 data-drag-preview:shadow-xl"
        >
          <ElementThumbnail
            type={item.key}
            isContainer={isContainer(item)}
            isEmpty={isContainer(item) && !hasChildren(item)}
            className="h-19 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[8px_8px]"
          />
          <span className="flex h-7 items-center gap-1.5 border-t bg-muted/40 px-2 text-muted-foreground group-hover/tile:bg-muted group-hover/tile:text-foreground">
            <ElementIcon type={item.key} className="size-3.5 shrink-0" />
            <span className="truncate">{item.label}</span>
          </span>
        </EditorToolboxItem>
      ))}
    </div>
  );
}

function Toolbox() {
  const [text, setText] = useState("");
  const search = text.trim().toLowerCase();
  const found = items.filter((item) => matches(item, search));

  return (
    <>
      <div className="sticky top-0 z-10 border-b bg-sidebar p-3">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search elements"
            placeholder={`Search ${items.length} elements`}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </InputGroup>
      </div>
      {search ? (
        <div className="p-3">
          {found.length > 0 ? (
            <ToolboxTiles items={found} />
          ) : (
            <p className="py-6 text-center text-muted-foreground">No element matches “{text}”.</p>
          )}
        </div>
      ) : (
        <InspectorSections>
          {groups.map((group) => (
            <InspectorSection key={group} label={group}>
              <ToolboxTiles items={items.filter((item) => item.group === group)} />
            </InspectorSection>
          ))}
        </InspectorSections>
      )}
    </>
  );
}

export { Toolbox };
