import { defineElement } from "@/editor/core/index.ts";

const inputOtp = defineElement({
  key: "input-otp",
  label: "Code input",
  group: "Form",
  tags: ["container"],
  props: { value: { type: "text", label: "Value", group: "Content" } },
  defaultProps: { value: "" },
});

const inputOtpGroup = defineElement({
  key: "input-otp-group",
  label: "Code input group",
  parent: "input-otp",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const inputOtpSlot = defineElement({
  key: "input-otp-slot",
  label: "Code input slot",
  parent: "input-otp-group",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const inputOtpSeparator = defineElement({
  key: "input-otp-separator",
  label: "Code input separator",
  parent: "input-otp",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

export { inputOtp, inputOtpGroup, inputOtpSeparator, inputOtpSlot };
