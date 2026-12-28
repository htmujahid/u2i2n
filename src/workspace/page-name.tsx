import { CheckIcon, LoaderCircleIcon, TriangleAlertIcon } from "lucide-react";
import { useEditor } from "@/editor/react/index.ts";
import { usePageTitle } from "./page-title.ts";

function SavingStatus() {
  const { saving } = useEditor();
  if (saving === "failed") {
    return (
      <span
        role="alert"
        title="This browser's storage is full or blocked."
        className="flex shrink-0 items-center gap-1 text-xs text-destructive"
      >
        <TriangleAlertIcon aria-hidden className="size-3.5" />
        Couldn't save
      </span>
    );
  }
  const isSaved = saving === "saved";
  const Icon = isSaved ? CheckIcon : LoaderCircleIcon;
  return (
    <span
      title={isSaved ? "Saved in this browser" : undefined}
      className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground"
    >
      <Icon aria-hidden className={isSaved ? "size-3.5" : "size-3.5 motion-safe:animate-spin"} />
      <span className="max-lg:sr-only">{isSaved ? "Saved" : "Saving…"}</span>
    </span>
  );
}

function PageName() {
  const { title, name, untitled, setTitle } = usePageTitle();
  return (
    <div className="flex min-w-0 items-center gap-2">
      <title>{`${name} – u2i2n`}</title>
      <input
        aria-label="Page name"
        title="Rename the page"
        autoComplete="off"
        spellCheck={false}
        value={title}
        placeholder={untitled}
        onChange={(event) => setTitle(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === "Escape") event.currentTarget.blur();
        }}
        className="field-sizing-content h-7 max-w-56 min-w-16 truncate border border-transparent bg-transparent px-1.5 text-sm font-medium outline-none placeholder:text-foreground hover:border-border focus-visible:border-ring focus-visible:bg-background focus-visible:placeholder:text-muted-foreground"
      />
      <SavingStatus />
    </div>
  );
}

export { PageName };
