import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EditorZoomIn, EditorZoomOut, useEditor, useZoom } from "@/editor/react/index.ts";
import { Hint } from "./hint.tsx";

const levels = ["25", "50", "75", "100", "150", "200", "400"];

function ZoomSelect() {
  const { selected, fitCanvas, fitWidth, fitSelected, zoomTo } = useEditor();
  const percent = String(Math.round(useZoom() * 100));
  const fits: Record<string, () => void> = {
    page: fitCanvas,
    width: fitWidth,
    selection: fitSelected,
  };
  return (
    <Select
      // One that fits isn't kept, so the level it gives is what's chosen after it.
      value={percent}
      onValueChange={(value) => {
        if (value === null) return;
        if (value in fits) fits[value]();
        else zoomTo(Number(value) / 100);
      }}
    >
      <SelectTrigger
        aria-label="Zoom level"
        size="sm"
        className="h-6! w-16 border-transparent px-1.5 py-0 text-foreground tabular-nums hover:bg-muted dark:bg-transparent [&_svg]:size-3!"
      >
        <SelectValue>{() => `${percent}%`}</SelectValue>
      </SelectTrigger>
      <SelectContent side="top" align="end" alignItemWithTrigger={false} className="w-40">
        <SelectGroup>
          <SelectItem value="page">Fit page</SelectItem>
          <SelectItem value="width">Fit width</SelectItem>
          <SelectItem value="selection" disabled={selected.length === 0}>
            Fit selection
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          {levels.map((level) => (
            <SelectItem key={level} value={level}>
              {`${level}%`}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function ZoomControls() {
  return (
    <div role="group" aria-label="Zoom" className="flex items-center">
      <Hint label="Zoom out" keys="-" side="top">
        <EditorZoomOut aria-label="Zoom out" render={<Button variant="ghost" size="icon-xs" />}>
          <MinusIcon />
        </EditorZoomOut>
      </Hint>
      <ZoomSelect />
      <Hint label="Zoom in" keys="+" side="top">
        <EditorZoomIn aria-label="Zoom in" render={<Button variant="ghost" size="icon-xs" />}>
          <PlusIcon />
        </EditorZoomIn>
      </Hint>
    </div>
  );
}

export { ZoomControls };
