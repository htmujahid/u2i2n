import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const stepper = defineElement({
  key: "stepper",
  label: "Stepper",
  group: "Navigation",
  tags: ["container"],
  props: {
    active: { type: "part", of: "stepper-item", label: "Current step", group: "Properties" },
  },
  defaultProps: { active: "" },
});

const stepperItem = defineElement({
  key: "stepper-item",
  label: "Stepper item",
  parent: "stepper",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const stepperTitle = defineElement({
  key: "stepper-title",
  label: "Stepper title",
  parent: "stepper-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Step" },
});

export { stepper, stepperItem, stepperTitle };
