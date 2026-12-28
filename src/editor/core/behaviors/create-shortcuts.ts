import type { Selection } from "./create-selection.ts";

const createShortcuts = (selection: Selection) => {
  // About all that's selected. The same on the canvas and in the layers.
  const edit = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        if (!event.altKey) return false;
        selection.move(event.key === "ArrowDown" ? 1 : -1);
        break;
      case "d":
        if (!event.ctrlKey && !event.metaKey) return false;
        selection.duplicate();
        break;
      case "a":
        if (!event.ctrlKey && !event.metaKey) return false;
        selection.toggleAll();
        break;
      case "Delete":
      case "Backspace":
        selection.remove();
        break;
      default:
        return false;
    }
    event.preventDefault();
    return true;
  };

  return {
    edit,
    keydown(event: KeyboardEvent) {
      if (edit(event)) return;
      switch (event.key) {
        case "ArrowDown":
        case "ArrowUp":
          event.preventDefault();
          if (event.shiftKey) selection.extend(event.key === "ArrowDown" ? 1 : -1);
          else selection.step(event.key === "ArrowDown" ? 1 : -1);
          break;
        case "Escape":
          selection.leave();
          break;
      }
    },
  };
};

export { createShortcuts };
