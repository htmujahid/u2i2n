import { defineElement } from "@/editor/core/index.ts";
import { contentProp } from "../part-props.ts";

const marker = defineElement({
  key: "marker",
  label: "Marker",
  group: "Chat",
  tags: ["container"],
  props: {
    variant: {
      type: "select",
      label: "Variant",
      group: "Properties",
      options: ["default", "separator", "border"],
    },
  },
  defaultProps: { variant: "default" },
});

const markerIcon = defineElement({
  key: "marker-icon",
  label: "Marker icon",
  parent: "marker",
  tags: ["container"],
  props: { icon: { type: "icon", label: "Icon", group: "Content" } },
  defaultProps: { icon: "check" },
  canContain: () => true,
});

const markerContent = defineElement({
  key: "marker-content",
  label: "Marker content",
  parent: "marker",
  tags: ["container"],
  props: { text: contentProp },
  defaultProps: { text: "Explored 4 files", style: { position: "relative" } },
  canContain: () => true,
});

export { marker, markerContent, markerIcon };
