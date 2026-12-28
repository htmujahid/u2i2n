import { PlayIcon } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { paths } from "@/paths.ts";
import { AppMenu } from "./app-menu.tsx";
import { DeviceToggle } from "./device-toggle.tsx";
import { Hint } from "./hint.tsx";
import { HistoryControls } from "./history-controls.tsx";
import { PageName } from "./page-name.tsx";
import { ThemeToggle } from "./theme-toggle.tsx";

const divider = "data-vertical:h-4 data-vertical:self-auto";

// About the page: what it's called, the screen it's for, and what to do with it.
function Header({ onShowShortcuts }: { onShowShortcuts: () => void }) {
  return (
    <header className="grid h-(--header-height) shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 border-b bg-background px-2">
      <div className="flex min-w-0 items-center gap-1.5">
        <AppMenu onShowShortcuts={onShowShortcuts} />
        <Hint label="Elements and layers" keys="mod+b">
          <SidebarTrigger aria-label="Elements and layers" />
        </Hint>
        <Separator orientation="vertical" className={divider} />
        <PageName />
      </div>
      <DeviceToggle />
      <div className="flex items-center justify-end gap-1.5">
        <HistoryControls />
        <Separator orientation="vertical" className={divider} />
        <ThemeToggle />
        <Button size="sm" className="ms-1" render={<Link href={paths.preview} />}>
          <PlayIcon />
          Preview
        </Button>
      </div>
    </header>
  );
}

export { Header };
