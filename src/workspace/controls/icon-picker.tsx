import { cn } from "cn";
import { ChevronDownIcon, XIcon } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { commonIcons, findIcons, NamedIcon } from "@/elements/icons.tsx";
import { loadAllIcons, useAllIcons } from "@/elements/use-all-icons.ts";
import { surface } from "./surface.ts";

// Four rows, which fit without scrolling.
const starters = [...commonIcons].slice(0, 28).map(([name, icon]) => ({ name, icon }));

// Drawing thousands at once would make typing slow.
const mostShown = 140;

type IconGridProps = { search: string; value: string; onPick: (name: string) => void };

function IconGrid({ search, value, onPick }: IconGridProps) {
  const { status, icons } = useAllIcons(search !== "");
  const found = useMemo(() => (search ? findIcons(search, icons) : starters), [search, icons]);
  const isLoading = status === "idle" || status === "loading";
  return (
    <>
      {found.length > 0 && (
        <div className={cn("grid grid-cols-7 gap-0.5", search && "max-h-52 overflow-y-auto")}>
          {found.slice(0, mostShown).map(({ name, icon: Icon }) => (
            <Button
              key={name}
              variant={name === value ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label={name}
              aria-pressed={name === value}
              title={name}
              onClick={() => onPick(name)}
            >
              <Icon aria-hidden />
            </Button>
          ))}
        </div>
      )}
      {search && (
        <p role="status" className="text-muted-foreground">
          {status === "failed"
            ? "The other icons couldn't be loaded."
            : isLoading
              ? "Loading all icons…"
              : found.length === 0
                ? `No icon matches “${search}”.`
                : found.length > mostShown
                  ? `The first ${mostShown} of ${found.length}. Type more to see fewer.`
                  : `${found.length} found`}
        </p>
      )}
      {search && status === "failed" && (
        <Button variant="outline" size="sm" onClick={() => void loadAllIcons()}>
          Try again
        </Button>
      )}
    </>
  );
}

type IconPickerProps = {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
};

function IconPicker({ id, label, value, onValueChange }: IconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const search = useDeferredValue(text.trim().toLowerCase());

  return (
    <>
      <Popover
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
          setText("");
        }}
      >
        <PopoverTrigger
          id={id}
          render={
            <Button
              variant="outline"
              className={cn(surface, "min-w-0 flex-1 justify-start px-2 font-normal")}
            />
          }
        >
          <NamedIcon name={value} className="size-3.5" />
          <span className="truncate capitalize">{value || "None"}</span>
          <ChevronDownIcon aria-hidden className="ms-auto size-3.5 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="end" aria-label={label} className="w-60">
          <Input
            type="search"
            aria-label="Search icons"
            placeholder="Search all icons"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <IconGrid
            search={search}
            value={value}
            onPick={(name) => {
              onValueChange(name);
              setIsOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {value && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove ${label.toLowerCase()}`}
          title="Remove"
          className="text-muted-foreground"
          onClick={() => onValueChange("")}
        >
          <XIcon />
        </Button>
      )}
    </>
  );
}

export { IconPicker };
