import { defineElement } from "@/editor/core/index.ts";

const navbar = defineElement({
  key: "navbar",
  label: "Navbar",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "24px",
      paddingTop: "12px",
      paddingRight: "16px",
      paddingBottom: "12px",
      paddingLeft: "16px",
      borderBottomWidth: "1px",
    },
  },
  canContain: () => true,
});

export { navbar };
