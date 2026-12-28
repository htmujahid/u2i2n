import { usePreference } from "@ui-sdk/react/preferences";
import { MoonIcon, SunIcon } from "lucide-react";
import { colorScheme } from "@/color-scheme.ts";
import { Button } from "@/components/ui/button";
import { Hint } from "./hint.tsx";

function ThemeToggle() {
  const { system, resolved } = usePreference(colorScheme);
  const next = resolved === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  return (
    <Hint label={label}>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        // Choosing what the system uses goes back to following it.
        onClick={(event) =>
          colorScheme.set(next === system ? "system" : next, {
            reason: "toggle-press",
            event: event.nativeEvent,
          })
        }
      >
        {resolved === "dark" ? <SunIcon /> : <MoonIcon />}
      </Button>
    </Hint>
  );
}

export { ThemeToggle };
