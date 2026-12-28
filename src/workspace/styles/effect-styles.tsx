import { Slider } from "@/components/ui/slider";
import { StyleRow } from "./style-rows.tsx";
import { useStyles } from "./use-styles.ts";

const shadows = [
  { label: "None", value: "none" },
  { label: "Small", value: "0 1px 3px rgb(0 0 0 / 0.12), 0 1px 2px rgb(0 0 0 / 0.08)" },
  { label: "Medium", value: "0 4px 12px rgb(0 0 0 / 0.12), 0 2px 4px rgb(0 0 0 / 0.08)" },
  { label: "Large", value: "0 12px 28px rgb(0 0 0 / 0.16), 0 4px 10px rgb(0 0 0 / 0.08)" },
  { label: "Extra large", value: "0 24px 56px rgb(0 0 0 / 0.24), 0 8px 20px rgb(0 0 0 / 0.1)" },
];

function EffectStyles() {
  const { styles, computed, set } = useStyles();
  const opacity = Math.round(Number(computed("opacity") || 1) * 100);
  return (
    <>
      <StyleRow label="Shadow" properties={["boxShadow"]}>
        <div role="group" aria-label="Shadow" className="grid w-full grid-cols-5 gap-1.5">
          {/* Light in both themes, as a shadow hardly shows on dark. */}
          {shadows.map(({ label, value }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              aria-pressed={styles.boxShadow === value}
              onClick={() => set({ boxShadow: styles.boxShadow === value ? "" : value })}
              className="grid h-9 place-items-center bg-neutral-100 outline-none focus-visible:ring-1 focus-visible:ring-ring aria-pressed:ring-1 aria-pressed:ring-blue-500"
            >
              <span aria-hidden className="size-4 bg-white" style={{ boxShadow: value }} />
            </button>
          ))}
        </div>
      </StyleRow>
      <StyleRow label="Opacity" properties={["opacity"]}>
        <div className="flex h-7 w-full items-center gap-2">
          <Slider
            aria-label="Opacity"
            value={[opacity]}
            onValueChange={(value) => set({ opacity: String([value].flat()[0] / 100) })}
          />
          <span className="w-9 shrink-0 text-end text-xs text-muted-foreground tabular-nums">
            {opacity}%
          </span>
        </div>
      </StyleRow>
    </>
  );
}

export { EffectStyles };
