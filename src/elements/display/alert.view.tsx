import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { viewOfText } from "../part-view.tsx";
import type { alert, alertIcon } from "./alert.ts";

function AlertView({ props, attributes, children }: ElementViewProps<typeof alert>) {
  return (
    <Alert {...attributes} variant={props.variant}>
      {children}
    </Alert>
  );
}

// The icon itself, as the alert makes room for an svg right inside it.
function AlertIconView({ props, attributes }: ElementViewProps<typeof alertIcon>) {
  return <NamedIcon {...attributes} name={props.icon} />;
}

const AlertTitleView = viewOfText(AlertTitle);
const AlertDescriptionView = viewOfText(AlertDescription);
const AlertActionView = viewOfText(AlertAction);

export { AlertActionView, AlertDescriptionView, AlertIconView, AlertTitleView, AlertView };
