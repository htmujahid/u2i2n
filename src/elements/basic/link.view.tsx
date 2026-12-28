import type { ElementViewProps } from "@/editor/react/index.ts";
import { TextWithIcons } from "../text-with-icons.tsx";
import type { link } from "./link.ts";

function LinkView({ props, attributes }: ElementViewProps<typeof link>) {
  return (
    // The mockup has one page, so its links lead nowhere.
    <a
      {...attributes}
      href="#"
      onClick={(event) => event.preventDefault()}
      className="font-medium underline underline-offset-4 hover:text-primary"
    >
      <TextWithIcons {...props} />
    </a>
  );
}

export { LinkView };
