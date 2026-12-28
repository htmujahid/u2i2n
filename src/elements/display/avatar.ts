import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const avatar = defineElement({
  key: "avatar",
  label: "Avatar",
  group: "Display",
  tags: ["shape"],
  props: {
    size: { type: "select", label: "Size", group: "Properties", options: ["sm", "default", "lg"] },
  },
  defaultProps: { size: "default" },
});

const avatarImage = defineElement({
  key: "avatar-image",
  label: "Avatar image",
  parent: "avatar",
  tags: ["image"],
  props: {
    src: { type: "text", label: "Photo", group: "Content", placeholder: "https://…" },
    alt: { type: "text", label: "Name", group: "Content" },
  },
  defaultProps: { src: "", alt: "" },
});

// Until there's a photo.
const avatarFallback = defineElement({
  key: "avatar-fallback",
  label: "Avatar fallback",
  parent: "avatar",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "CN" },
});

const avatarBadge = defineElement({
  key: "avatar-badge",
  label: "Avatar badge",
  parent: "avatar",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const avatarGroup = defineElement({
  key: "avatar-group",
  label: "Avatar group",
  group: "Display",
  tags: ["container"],
  props: {},
  defaultProps: { style: { width: "fit-content" } },
  canContain: ({ key }) => key === "avatar",
});

const avatarGroupCount = defineElement({
  key: "avatar-group-count",
  label: "Avatar group count",
  parent: "avatar-group",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "+3" },
});

export { avatar, avatarBadge, avatarFallback, avatarGroup, avatarGroupCount, avatarImage };
