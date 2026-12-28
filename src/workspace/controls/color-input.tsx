import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
} from "@ui-sdk/react/color-picker";
import { cn } from "cn";
import { PipetteIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { surface } from "./surface.ts";

// The colors of the shadcn theme. They follow the page between light and dark.
const themeColors = [
  "background",
  "foreground",
  "card",
  "primary",
  "primary-foreground",
  "secondary",
  "muted",
  "muted-foreground",
  "accent",
  "destructive",
  "border",
  "ring",
];

const toLabel = (name: string) => name[0].toUpperCase() + name.slice(1).replace("-", " ");

const themeNameOf = (value: string) => /^var\(--(.+)\)$/.exec(value)?.[1];

const checkers =
  "bg-[repeating-conic-gradient(var(--border)_0_25%,var(--background)_0_50%)] bg-size-[8px_8px]";

const thumb =
  "size-3 -translate-x-1/2 rounded-full border-2 border-white bg-(--color-picker-color) shadow-[0_0_0_1px_rgb(0_0_0/0.4)] outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Swatch({ color, className }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block size-4 shrink-0 ring-1 ring-border", checkers, className)}
    >
      <span className="block size-full" style={{ backgroundColor: color }} />
    </span>
  );
}

// Picking starts from white where there's no color, as it would stay transparent otherwise.
const toStart = (computed: string) =>
  !computed || computed === "rgba(0, 0, 0, 0)" ? "#ffffff" : computed;

type ColorInputProps = {
  label: string;
  value: string;
  // The color on the canvas.
  computed: string;
  onValueChange: (value: string) => void;
};

function ColorInput({ label, value, computed, onValueChange }: ColorInputProps) {
  const themeName = themeNameOf(value);
  return (
    <Popover>
      <PopoverTrigger
        aria-label={label}
        className={cn(
          surface,
          "flex w-full min-w-0 items-center gap-2 border px-1.5 text-start outline-none",
        )}
      >
        <Swatch color={computed || value} />
        <span className={cn("truncate", !value && "text-muted-foreground")}>
          {themeName ? toLabel(themeName) : value || "Default"}
        </span>
      </PopoverTrigger>
      <PopoverContent side="left" align="start" className="w-60 gap-3 p-3" aria-label={label}>
        <div role="group" aria-label="Theme colors" className="grid grid-cols-6 gap-1.5">
          {themeColors.map((name) => (
            <button
              key={name}
              type="button"
              title={toLabel(name)}
              aria-label={toLabel(name)}
              aria-pressed={name === themeName}
              onClick={() => onValueChange(`var(--${name})`)}
              className="outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-blue-500"
            >
              <Swatch color={`var(--${name})`} className="h-6 w-full" />
            </button>
          ))}
        </div>
        <ColorPicker
          aria-label="Custom color"
          format="hex"
          value={themeName || !value ? toStart(computed) : value}
          onValueChange={(next) => onValueChange(next)}
          className="flex flex-col gap-3"
        >
          <ColorPickerArea className="relative h-32 w-full touch-none [background:var(--color-area-background)]">
            <ColorPickerAreaThumb className={cn(thumb, "-translate-y-1/2")} />
          </ColorPickerArea>
          <ColorPickerSlider
            channel="hue"
            className="relative h-3 w-full touch-none [background:var(--color-slider-spectrum)]"
          >
            <ColorPickerSliderThumb className={cn(thumb, "top-0")} />
          </ColorPickerSlider>
          <ColorPickerSlider
            channel="alpha"
            className={cn("relative h-3 w-full touch-none", checkers)}
          >
            <span className="absolute inset-0 [background:var(--color-slider-background)]" />
            <ColorPickerSliderThumb className={cn(thumb, "top-0")} />
          </ColorPickerSlider>
          <div className="flex gap-1.5">
            <ColorPickerInput
              aria-label="Color value"
              className={cn(surface, "w-full min-w-0 border px-2 outline-none")}
            />
            <ColorPickerEyeDropper
              aria-label="Pick from the screen"
              title="Pick from the screen"
              className="grid size-7 shrink-0 place-items-center bg-muted outline-none hover:bg-accent focus-visible:ring-1 focus-visible:ring-ring [&_svg]:size-3.5"
            >
              <PipetteIcon aria-hidden />
            </ColorPickerEyeDropper>
          </div>
        </ColorPicker>
      </PopoverContent>
    </Popover>
  );
}

export { ColorInput };
