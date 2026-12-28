import type { CSSProperties } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { shownParts } from "@/editor/core/index.ts";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import type {
  carousel,
  carouselContent,
  carouselItem,
  carouselNext,
  carouselPrevious,
} from "./carousel.ts";

function CarouselView({ attributes, children }: ElementViewProps<typeof carousel>) {
  const { node } = useViewState();
  const content = node.children.find(({ type }) => type === "carousel-content");
  const { active, perView } = content?.props ?? {};
  // A page starts at every slide, as long as the slides fill it.
  const shown = content && shownParts(content, "carousel-item", active, Number(perView))[0];
  const page = Math.max(content?.children.findIndex((child) => child === shown) ?? 0, 0) + 1;
  return (
    <Carousel
      // Starts over when the inspector changes the active one.
      key={page}
      {...attributes}
      defaultPage={page}
      aria-label="Carousel"
      // It scrolls on its own, and the arrows say so.
      className="**:data-[slot=carousel-viewport]:no-scrollbar"
    >
      {children}
    </Carousel>
  );
}

function CarouselContentView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof carouselContent>) {
  const style = { ...(attributes.style as object), "--slides": props.perView } as CSSProperties;
  return (
    <CarouselContent {...attributes} style={style}>
      {children}
    </CarouselContent>
  );
}

function CarouselItemView({ props, attributes, children }: ElementViewProps<typeof carouselItem>) {
  return (
    <CarouselItem {...attributes} className="basis-[calc(100%/var(--slides))]">
      <PartText>{props.text}</PartText>
      {children}
    </CarouselItem>
  );
}

function CarouselPreviousView({ attributes }: ElementViewProps<typeof carouselPrevious>) {
  return <CarouselPrevious {...attributes} className="start-2" />;
}

function CarouselNextView({ attributes }: ElementViewProps<typeof carouselNext>) {
  return <CarouselNext {...attributes} className="end-2" />;
}

export {
  CarouselContentView,
  CarouselItemView,
  CarouselNextView,
  CarouselPreviousView,
  CarouselView,
};
