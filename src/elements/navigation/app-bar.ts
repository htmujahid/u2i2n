import { defineElement } from "@/editor/core/index.ts";

const appBar = defineElement({
  key: "app-bar",
  label: "App bar",
  group: "Navigation",
  tags: ["container"],
  props: {},
  defaultProps: {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "8px",
      height: "56px",
      paddingRight: "8px",
      paddingLeft: "8px",
      borderBottomWidth: "1px",
    },
  },
  canContain: () => true,
});

export { appBar };
