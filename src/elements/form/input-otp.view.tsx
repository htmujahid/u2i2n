import type { ComponentProps } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfShape } from "../part-view.tsx";
import { ParentContext, partsOf, usePartIndex } from "../parts.ts";
import type { inputOtp, inputOtpSlot } from "./input-otp.ts";
import { useControl } from "./use-control.ts";

function InputOtpView({ props, attributes, children }: ElementViewProps<typeof inputOtp>) {
  const { node } = useViewState();
  const control = useControl("Code");
  const length = partsOf(node, "input-otp-slot").length;
  return (
    <InputOTP
      key={`${length} ${props.value}`}
      {...(attributes as Partial<ComponentProps<typeof InputOTP>>)}
      {...control}
      maxLength={length}
      defaultValue={props.value.slice(0, length)}
    >
      <ParentContext value={node}>{children}</ParentContext>
    </InputOTP>
  );
}

function InputOtpSlotView({ attributes }: ElementViewProps<typeof inputOtpSlot>) {
  return (
    <InputOTPSlot
      {...(attributes as Partial<ComponentProps<typeof InputOTPSlot>>)}
      index={usePartIndex()}
    />
  );
}

const InputOtpGroupView = viewOfGroup(InputOTPGroup);
const InputOtpSeparatorView = viewOfShape(InputOTPSeparator);

export { InputOtpGroupView, InputOtpSeparatorView, InputOtpSlotView, InputOtpView };
