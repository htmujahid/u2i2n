import {
  ChevronDownIcon,
  DownloadIcon,
  FilePlusIcon,
  KeyboardIcon,
  Layers2Icon,
  UploadIcon,
} from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { useEditor } from "@/editor/react/index.ts";
import { downloadPage } from "./page-file.ts";
import { usePageTitle } from "./page-title.ts";

// What's about the whole app, and needed too rarely for a button of its own.
function AppMenu({ onShowShortcuts }: { onShowShortcuts: () => void }) {
  const { count, clear, exportPage, importPage } = useEditor();
  const { title, name } = usePageTitle();
  const fileRef = useRef<HTMLInputElement>(null);
  const isEmpty = count === 0 && !title;

  const importFile = async (file: File) => {
    const text = await file.text().catch(() => "");
    if (importPage(text)) return;
    toast.error("This file couldn't be imported", {
      description: `“${file.name}” isn't a page exported from u2i2n.`,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="u2i2n menu"
        render={<Button variant="ghost" size="sm" className="gap-1 px-1.5" />}
      >
        <span className="grid size-5 place-items-center bg-foreground text-background">
          <Layers2Icon className="size-3.5" />
        </span>
        <ChevronDownIcon className="size-3 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        {/* Undo brings the old page back, so this and importing don't ask first. */}
        <DropdownMenuItem disabled={isEmpty} onSelect={() => clear()}>
          <FilePlusIcon />
          New page
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => fileRef.current?.click()}>
          <UploadIcon />
          Import
        </DropdownMenuItem>
        <DropdownMenuItem disabled={isEmpty} onSelect={() => downloadPage(name, exportPage())}>
          <DownloadIcon />
          Export
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onShowShortcuts}>
          <KeyboardIcon />
          Keyboard shortcuts
        </DropdownMenuItem>
      </DropdownMenuContent>
      {/* Outside the menu, which is gone by the time a file is picked. */}
      <input
        ref={fileRef}
        type="file"
        accept=".json,application/json"
        aria-label="Page to import"
        hidden
        onChange={(event) => {
          const [file] = event.target.files ?? [];
          if (file) void importFile(file);
          // So the same file can be picked again.
          event.target.value = "";
        }}
      />
    </DropdownMenu>
  );
}

export { AppMenu };
