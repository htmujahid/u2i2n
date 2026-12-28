import { RotateCcwIcon } from "lucide-react";
import type { ReactNode } from "react";

type ControlRowProps = {
  label: string;
  htmlFor?: string;
  // Something was changed here, so the label takes it back.
  onReset?: () => void;
  hint?: string;
  children: ReactNode;
};

function ControlRow({ label, htmlFor, onReset, hint, children }: ControlRowProps) {
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2">
      {onReset ? (
        <button
          type="button"
          aria-label={`Reset ${label.toLowerCase()}`}
          title="Reset"
          onClick={onReset}
          className="group/reset flex h-7 items-center gap-1 text-xs text-foreground outline-none focus-visible:underline"
        >
          <span className="truncate">{label}</span>
          <span className="size-1 shrink-0 rounded-full bg-blue-500 group-hover/reset:hidden group-focus-visible/reset:hidden" />
          <RotateCcwIcon
            aria-hidden
            className="hidden size-3 shrink-0 text-blue-500 group-hover/reset:block group-focus-visible/reset:block"
          />
        </button>
      ) : (
        <label htmlFor={htmlFor} className="flex h-7 items-center text-xs text-muted-foreground">
          {label}
        </label>
      )}
      <div className="flex min-w-0 gap-1.5">{children}</div>
      {hint && <p className="col-start-2 text-[11px] leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
}

export { ControlRow };
