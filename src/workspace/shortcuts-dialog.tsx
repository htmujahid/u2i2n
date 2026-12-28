import { formatShortcut } from "@ui-sdk/core/shortcuts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

const groups = [
  {
    label: "Edit",
    shortcuts: [
      { label: "Undo", keys: [formatShortcut("mod+z")] },
      { label: "Redo", keys: [formatShortcut("mod+shift+z")] },
      { label: "Duplicate", keys: [formatShortcut("mod+d")] },
      { label: "Delete", keys: [formatShortcut("Delete")] },
      {
        label: "Move earlier or later",
        keys: [formatShortcut("alt+ArrowUp"), formatShortcut("alt+ArrowDown")],
      },
    ],
  },
  {
    label: "Select",
    shortcuts: [
      {
        label: "Previous or next element",
        keys: [formatShortcut("ArrowUp"), formatShortcut("ArrowDown")],
      },
      { label: "What it's in", keys: [formatShortcut("Escape")] },
      { label: "Several", keys: ["Drag on an empty spot"] },
      { label: "Add or remove one", keys: [formatShortcut("shift"), "Click"] },
      {
        label: "Extend to the ones next to it",
        keys: [formatShortcut("shift+ArrowUp"), formatShortcut("shift+ArrowDown")],
      },
      { label: "All next to it", keys: [formatShortcut("mod+a")] },
    ],
  },
  {
    label: "View",
    shortcuts: [
      { label: "Zoom out or in", keys: ["-", "+"] },
      { label: "Zoom to 100%", keys: ["0"] },
      { label: "Move around", keys: ["Space", "Drag"] },
      { label: "Elements and layers", keys: [formatShortcut("mod+b")] },
    ],
  },
];

type ShortcutsDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

function ShortcutsDialog({ open, onOpenChange }: ShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(open) => onOpenChange(open)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>Click the canvas first, so the keys go to it.</DialogDescription>
        </DialogHeader>
        {groups.map(({ label, shortcuts }) => (
          <section key={label} aria-label={label}>
            <h3 className="mb-1 text-xs font-medium">{label}</h3>
            <dl className="divide-y text-xs">
              {shortcuts.map(({ label, keys }) => (
                <div key={label} className="flex items-center justify-between py-1.5">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd>
                    <KbdGroup>
                      {keys.map((key) => (
                        <Kbd key={key}>{key}</Kbd>
                      ))}
                    </KbdGroup>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </DialogContent>
    </Dialog>
  );
}

export { ShortcutsDialog };
