import { ArrowLeftIcon } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EditorPreview, useEditor } from "@/editor/react/index.ts";
import { paths } from "@/paths.ts";
import { DeviceToggle } from "@/workspace/device-toggle.tsx";
import { devices } from "@/workspace/devices.ts";
import { usePageTitle } from "@/workspace/page-title.ts";
import { ThemeToggle } from "@/workspace/theme-toggle.tsx";

function PreviewHeader() {
  const { name } = usePageTitle();
  return (
    <header className="grid h-12 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 border-b bg-background px-2">
      <div className="flex min-w-0 items-center gap-2">
        <title>{name}</title>
        <Button variant="ghost" size="sm" render={<Link href={paths.editor} />}>
          <ArrowLeftIcon />
          Back to editor
        </Button>
        <Separator orientation="vertical" className="data-vertical:h-4 data-vertical:self-auto" />
        <h1 className="truncate text-sm font-medium">{name}</h1>
      </div>
      <DeviceToggle />
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
    </header>
  );
}

function Preview() {
  const { count, device } = useEditor();
  // A desktop page fills the browser, as a real one does.
  const maxWidth = device.key === devices[0].key ? undefined : device.width;

  return (
    <div className="flex h-svh flex-col bg-muted">
      <PreviewHeader />
      {count === 0 ? (
        <p className="m-auto text-sm text-muted-foreground">
          Nothing to preview yet. Add an element in the editor first.
        </p>
      ) : (
        // Scrolls by itself, so a sticky element stops below the header.
        <main className="flex min-h-0 flex-1 flex-col overflow-auto">
          <EditorPreview
            className="relative isolate mx-auto flex w-full flex-[1_0_auto] flex-col"
            style={{ maxWidth }}
          />
        </main>
      )}
    </div>
  );
}

export { Preview };
