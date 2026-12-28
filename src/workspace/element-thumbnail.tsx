import { cn } from "cn";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ElementPreview } from "@/editor/react/index.ts";

const padding = 10;
// Smaller than this nobody can tell what it is, so a tall one is cut off at the bottom instead.
const minScale = 0.5;

// Without what's cut off, like the slides that aren't in view.
const visiblePartsOf = (el: Element): Element[] =>
  getComputedStyle(el).overflow === "visible"
    ? [el, ...[...el.children].flatMap(visiblePartsOf)]
    : [el];

// What's drawn can be wider than its own box, like a row of page numbers.
const boundsOf = (el: Element) => {
  const rects = visiblePartsOf(el)
    .map((part) => part.getBoundingClientRect())
    // Leaves out text that's only there for screen readers.
    .filter(({ width, height }) => width > 1 || height > 1);
  const left = Math.min(...rects.map((rect) => rect.left));
  const top = Math.min(...rects.map((rect) => rect.top));
  const width = Math.max(...rects.map((rect) => rect.right)) - left;
  const height = Math.max(...rects.map((rect) => rect.bottom)) - top;
  return { left, top, width, height };
};

type ElementThumbnailProps = {
  type: string;
  // A container takes the width it gets, and an empty one needs an outline to be seen.
  isContainer: boolean;
  isEmpty: boolean;
  className?: string;
};

// The real element, made to fit, so a new element has a thumbnail by itself.
function ElementThumbnail({ type, isContainer, isEmpty, className }: ElementThumbnailProps) {
  const areaRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // There are many, so one is drawn once it's near the part of the list in view.
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect();
      },
      { rootMargin: "300px" },
    );
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const area = areaRef.current;
    const stage = stageRef.current;
    const element = stage?.firstElementChild;
    if (!area || !stage || !element) return;
    stage.style.transform = "none";
    const origin = stage.getBoundingClientRect();
    const { left, top, width, height } = boundsOf(element);
    const room = { width: area.clientWidth - padding * 2, height: area.clientHeight - padding * 2 };
    const scale = Math.min(
      1,
      room.width / width,
      Math.max(room.height / Math.max(height, 1), minScale),
    );
    const x = (area.clientWidth - width * scale) / 2 - (left - origin.left) * scale;
    const y =
      Math.max((area.clientHeight - height * scale) / 2, padding) - (top - origin.top) * scale;
    stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }, [type, isSeen]);

  return (
    <span
      ref={areaRef}
      aria-hidden
      inert
      className={cn("relative block overflow-hidden", className)}
    >
      <div
        ref={stageRef}
        className={cn(
          "absolute start-0 top-0 flex w-40 origin-top-left flex-col items-start text-foreground **:animate-none! *:data-[slot=separator]:bg-muted-foreground",
          isContainer && "*:w-full",
          isEmpty && "*:min-h-16 *:outline-1 *:outline-dashed *:outline-muted-foreground/60",
        )}
      >
        {isSeen && <ElementPreview type={type} />}
      </div>
    </span>
  );
}

export { ElementThumbnail };
