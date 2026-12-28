import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const carousel = defineElement({
  key: "carousel",
  label: "Carousel",
  group: "Layout",
  tags: ["container"],
  props: {},
  defaultProps: { style: { position: "relative" } },
});

const carouselContent = defineElement({
  key: "carousel-content",
  label: "Carousel content",
  parent: "carousel",
  tags: ["container"],
  props: {
    active: {
      type: "part",
      of: "carousel-item",
      label: "Active slide",
      group: "Properties",
      perView: "perView",
    },
    perView: {
      type: "select",
      label: "In view",
      group: "Properties",
      options: ["1", "2", "3"],
    },
  },
  defaultProps: { active: "", perView: "1" },
});

const carouselItem = defineElement({
  key: "carousel-item",
  label: "Carousel item",
  parent: "carousel-content",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "", style: { position: "relative" } },
  canContain: () => true,
});

const carouselPrevious = defineElement({
  key: "carousel-previous",
  label: "Carousel previous",
  parent: "carousel",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const carouselNext = defineElement({
  key: "carousel-next",
  label: "Carousel next",
  parent: "carousel",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export { carousel, carouselContent, carouselItem, carouselNext, carouselPrevious };
