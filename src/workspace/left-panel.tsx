import { LayersIcon, LayoutGridIcon } from "lucide-react";
import { Sidebar, SidebarContent, SidebarHeader } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers } from "./layers.tsx";
import { Toolbox } from "./toolbox.tsx";

// Looks like the inspector's `Segmented`: a quiet track with the open tab raised in it.
const segmented = {
  list: "w-full gap-0.5 p-0.5",
  tab: "h-full border-0 text-muted-foreground data-[selected]:shadow-xs dark:data-[selected]:bg-input",
};

function LeftPanel() {
  return (
    <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height)-var(--footer-height))]!">
      <Tabs defaultValue="elements" className="min-h-0 flex-1 gap-0">
        <SidebarHeader className="h-11 justify-center border-b px-3 py-0">
          <TabsList className={segmented.list}>
            <TabsTrigger value="elements" className={segmented.tab}>
              <LayoutGridIcon className="size-3.5" />
              Elements
            </TabsTrigger>
            <TabsTrigger value="layers" className={segmented.tab}>
              <LayersIcon className="size-3.5" />
              Layers
            </TabsTrigger>
          </TabsList>
        </SidebarHeader>
        <SidebarContent className="gap-0">
          <TabsContent value="elements">
            <Toolbox />
          </TabsContent>
          <TabsContent value="layers" className="py-1">
            <Layers />
          </TabsContent>
        </SidebarContent>
      </Tabs>
    </Sidebar>
  );
}

export { LeftPanel };
