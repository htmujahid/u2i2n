import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfShape, viewOfText } from "../part-view.tsx";
import type { buttonGroup } from "./button-group.ts";

function ButtonGroupView({ props, attributes, children }: ElementViewProps<typeof buttonGroup>) {
  return (
    <ButtonGroup {...attributes} orientation={props.orientation}>
      {children}
    </ButtonGroup>
  );
}

const ButtonGroupSeparatorView = viewOfShape(ButtonGroupSeparator);
const ButtonGroupTextView = viewOfText(ButtonGroupText);

export { ButtonGroupSeparatorView, ButtonGroupTextView, ButtonGroupView };
