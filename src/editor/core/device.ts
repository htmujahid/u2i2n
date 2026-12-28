// A screen the mockup is made for, like a phone. `height` is what shows without scrolling.
type EditorDevice = { key: string; label: string; width: number; height: number };

// The first one is where the editor starts.
type EditorDevices = readonly [EditorDevice, ...EditorDevice[]];

export type { EditorDevice, EditorDevices };
