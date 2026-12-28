import { useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import type { StyleProperty } from "@/editor/core/index.ts";

const parse = (value: string) => {
  const match = /^(-?(?:\d+\.?\d*|\.\d+))([a-z%]*)$/i.exec(value.trim());
  return match && { amount: Number(match[1]), unit: match[2] };
};

const round = (amount: number) => Math.round(amount * 100) / 100;

// What a relative unit starts at, as pixels say nothing about it.
const starts: Record<string, number> = { "%": 100, em: 0, "": 1.5 };

const convert = (amount: number, from: string, to: string) => {
  if (to === from) return amount;
  if (to in starts) return starts[to];
  const pixels = from === "rem" ? amount * 16 : amount;
  return round(to === "rem" ? pixels / 16 : pixels);
};

const supports = (property: string, value: string) =>
  CSS.supports(
    property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
    value,
  );

type LengthOptions = {
  // Decides what's valid.
  property: StyleProperty;
  value: string;
  // What it is without a value.
  computed: string;
  defaultUnit?: string;
  onValueChange: (value: string) => void;
};

// The first press takes the whole value, so typing replaces it. The next one places the caret.
const selectOnPress = (event: MouseEvent<HTMLInputElement>) => {
  if (event.button !== 0 || event.currentTarget === document.activeElement) return;
  // The browser would place the caret after the focus, and lose the selection.
  event.preventDefault();
  event.currentTarget.focus();
};

// A number with a unit, or any other CSS the property takes, like `auto`.
const useLength = ({
  property,
  value,
  computed,
  defaultUnit = "px",
  onValueChange,
}: LengthOptions) => {
  const [draft, setDraft] = useState<string | null>(null);
  const current = parse(value);
  // Only a line height has a `normal` that isn't zero.
  const shown = parse(computed === "normal" && property !== "lineHeight" ? "0px" : computed);
  const base = current ?? shown;

  const look = shown ? String(round(shown.amount)) : computed;
  // A value to edit, unlike a word such as "Mixed", which can only be a placeholder.
  const isEditable = shown !== null || supports(property, computed);

  const change = (text: string) => {
    setDraft(text);
    const typed = text.trim();
    const amount = parse(typed);
    const unit = current?.unit ?? defaultUnit;
    const next = amount && !amount.unit ? `${amount.amount}${unit}` : typed;
    if (!next || supports(property, next)) onValueChange(next);
  };

  const step = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") return setDraft(null);
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const { amount, unit } = base ?? { amount: 0, unit: defaultUnit };
    const isWhole = ["px", "%", "deg"].includes(unit) || property === "zIndex";
    const size = isWhole ? 1 : 0.1;
    const by = size * (event.shiftKey ? 10 : 1) * (event.key === "ArrowUp" ? 1 : -1);
    const next = `${round(amount + by)}${unit}`;
    if (!supports(property, next)) return;
    setDraft(null);
    onValueChange(next);
  };

  return {
    isTyping: draft !== null,
    unit: current ? current.unit : value || defaultUnit,
    setUnit: (unit: string) => {
      setDraft(null);
      onValueChange(`${convert(base?.amount ?? 0, base?.unit ?? unit, unit)}${unit}`);
    },
    inputProps: {
      value: draft ?? (current ? String(current.amount) : value || (isEditable ? look : "")),
      placeholder: look,
      // It comes from the element, and nobody chose it.
      "data-default": value ? undefined : "",
      onMouseDown: selectOnPress,
      onFocus: (event: FocusEvent<HTMLInputElement>) => event.currentTarget.select(),
      onChange: (event: { target: { value: string } }) => change(event.target.value),
      onBlur: () => setDraft(null),
      onKeyDown: step,
    },
  };
};

export { useLength, type LengthOptions };
