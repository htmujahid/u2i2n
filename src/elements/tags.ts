// What an element is. The style panel gives every kind the common styles, and some their own.
type ElementTag =
  | "page"
  | "container"
  | "text"
  | "image"
  | "button"
  // A form field or something else with parts of its own, like a slider.
  | "control"
  // A few words in a small box, like a badge.
  | "label"
  // A box with nothing to write in, like an avatar.
  | "shape"
  | "icon";

export type { ElementTag };
