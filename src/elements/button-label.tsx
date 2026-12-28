import type { Icons } from "./icon-props.ts";
import { NamedIcon } from "./icons.tsx";

// What's in a button, with the spacing its shadcn component has for icons. One with only icons is
// still named after them.
function ButtonLabel({ startIcon, endIcon, label }: Icons & { label: string }) {
  const iconNames = [startIcon, endIcon].filter(Boolean).join(", ");
  return (
    <>
      <NamedIcon name={startIcon} data-icon="inline-start" />
      {label || (iconNames && <span className="sr-only">{iconNames}</span>)}
      <NamedIcon name={endIcon} data-icon="inline-end" />
    </>
  );
}

export { ButtonLabel };
