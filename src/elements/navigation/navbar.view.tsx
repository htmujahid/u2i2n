import type { ElementViewProps } from "@/editor/react/index.ts";
import type { navbar } from "./navbar.ts";

function NavbarView({ attributes, children }: ElementViewProps<typeof navbar>) {
  return <header {...attributes}>{children}</header>;
}

export { NavbarView };
