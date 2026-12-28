import type { Icons } from "./icon-props.ts";
import { NamedIcon } from "./icons.tsx";

// The icons are as large as the text, and stay at the first line of a long one.
function TextWithIcons({ startIcon, endIcon, text }: Icons & { text: string }) {
  if (!startIcon && !endIcon) return text;
  return (
    <span className="inline-flex max-w-full gap-[0.4em] align-top [text-decoration:inherit] [&>svg]:h-lh [&>svg]:w-[1em] [&>svg]:shrink-0">
      <NamedIcon name={startIcon} />
      <span className="min-w-0">{text}</span>
      <NamedIcon name={endIcon} />
    </span>
  );
}

export { TextWithIcons };
