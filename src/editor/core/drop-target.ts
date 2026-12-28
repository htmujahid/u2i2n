import type { NodePlace } from "./document.ts";

type Orientation = "horizontal" | "vertical";

// `line` is where the drop shows on the canvas. An empty parent has none.
type DropLine = { orientation: Orientation; left: number; top: number; length: number };

// Where the drop shows in a layers panel, next to or in the row of a node.
type LayerDrop = { id: string; position: "before" | "after" | "inside" | "first" };

type DropTarget = NodePlace & { line: DropLine | null; layer?: LayerDrop };

const contains = ({ left, right, top, bottom }: DOMRect, x: number, y: number) =>
  x >= left && x <= right && y >= top && y <= bottom;

const distanceTo = ({ left, right, top, bottom }: DOMRect, x: number, y: number) =>
  Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));

// Placed on its own, like a badge in a corner, so the children around it don't make room for it.
const isOutOfFlow = (el: Element) => ["absolute", "fixed"].includes(getComputedStyle(el).position);

// Which way the element places one child after another.
const directionOf = (el: Element): Orientation => {
  const style = getComputedStyle(el);
  const { display, flexDirection, gridAutoFlow } = style;
  if (display.endsWith("grid")) {
    // With only one column or row to fill, every child starts the next one.
    const isColumn = gridAutoFlow.startsWith("column");
    const tracks = isColumn ? style.gridTemplateRows : style.gridTemplateColumns;
    return tracks.split(" ").length > 1 === isColumn ? "vertical" : "horizontal";
  }
  if (display === "table-row") return "horizontal";
  return display.endsWith("flex") && flexDirection.startsWith("row") ? "horizontal" : "vertical";
};

const along = (rect: DOMRect, direction: Orientation) =>
  direction === "horizontal" ? [rect.left, rect.right] : [rect.top, rect.bottom];

const edge = 8;

// At its two ends, a drop goes next to a node instead of inside it.
const isAtEdge = (rect: DOMRect, direction: Orientation, x: number, y: number) => {
  const [start, end] = along(rect, direction);
  const at = direction === "horizontal" ? x : y;
  const size = Math.min(edge, (end - start) / 4);
  return at < start + size || at > end - size;
};

const across = (rect: DOMRect, direction: Orientation) =>
  along(rect, direction === "horizontal" ? "vertical" : "horizontal");

// Children wrap onto a new line when one starts before the end of the last.
const toLines = (children: DOMRect[], direction: Orientation) => {
  const lines: DOMRect[][] = [];
  for (const rect of children) {
    const last = lines.at(-1)?.at(-1);
    if (last && along(rect, direction)[0] >= along(last, direction)[1] - 1) {
      lines.at(-1)?.push(rect);
    } else lines.push([rect]);
  }
  return lines;
};

// How far a line reaches across: the top and bottom of a row, or the sides of a column.
const extentOf = (line: DOMRect[], direction: Orientation) => {
  const spans = line.map((rect) => across(rect, direction));
  return [Math.min(...spans.map(([start]) => start)), Math.max(...spans.map(([, end]) => end))];
};

// Where the point falls between the children: before the first one whose middle is past it.
const findGap = (children: DOMRect[], direction: Orientation, x: number, y: number) => {
  const isRow = direction === "horizontal";
  const lines = toLines(children, direction);
  // The first line that reaches the point, or the last one.
  const reached = lines.findIndex((line) => (isRow ? y : x) <= extentOf(line, direction)[1]);
  const at = reached === -1 ? Math.max(lines.length - 1, 0) : reached;
  const line = lines[at] ?? [];

  const spans = line.map((rect) => along(rect, direction));
  const inLine = spans.filter(([start, end]) => (isRow ? x : y) > (start + end) / 2).length;
  const before = spans[inLine - 1]?.[1];
  const after = spans[inLine]?.[0];
  return {
    index: lines.slice(0, at).flat().length + inLine,
    position:
      before !== undefined && after !== undefined ? (before + after) / 2 : (after ?? before),
    // With several lines, the drop is shown next to only this one.
    extent: lines.length > 1 ? extentOf(line, direction) : null,
  };
};

export {
  contains,
  directionOf,
  distanceTo,
  findGap,
  isAtEdge,
  isOutOfFlow,
  type DropTarget,
  type LayerDrop,
};
