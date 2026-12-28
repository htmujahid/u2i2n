import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useEditor } from "@/editor/react/index.ts";
import { devices } from "./devices.ts";

function DeviceToggle() {
  const { device, setDevice } = useEditor();
  return (
    <ToggleGroup
      aria-label="Device"
      value={[device.key]}
      deselectable={false}
      onValueChange={([key]) => setDevice(key)}
      className="h-8 gap-0.5 bg-muted p-0.5"
    >
      {devices.map(({ key, label, width, icon: Icon }) => (
        <ToggleGroupItem
          key={key}
          value={key}
          aria-label={label}
          title={`${label}, ${width} px wide`}
          className="h-7 gap-1.5 px-2.5 text-xs text-muted-foreground hover:bg-transparent hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs dark:aria-pressed:bg-input [&_svg]:size-3.5!"
        >
          <Icon aria-hidden />
          <span className="max-lg:hidden">{label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export { DeviceToggle };
