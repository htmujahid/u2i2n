import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { NamedIcon } from "../icons.tsx";
import { viewOfGroup, viewOfMedia, viewOfText } from "../part-view.tsx";
import type { attachment, attachmentAction } from "./attachment.ts";

function AttachmentView({ props, attributes, children }: ElementViewProps<typeof attachment>) {
  return (
    <Attachment
      {...attributes}
      state={props.state}
      size={props.size}
      orientation={props.orientation}
    >
      {children}
    </Attachment>
  );
}

function AttachmentActionView({ props, attributes }: ElementViewProps<typeof attachmentAction>) {
  return (
    <AttachmentAction {...attributes} aria-label={props.icon || "Action"}>
      <NamedIcon name={props.icon} />
    </AttachmentAction>
  );
}

const AttachmentMediaView = viewOfMedia(AttachmentMedia);
const AttachmentContentView = viewOfGroup(AttachmentContent);
const AttachmentTitleView = viewOfText(AttachmentTitle);
const AttachmentDescriptionView = viewOfText(AttachmentDescription);
const AttachmentActionsView = viewOfGroup(AttachmentActions);
const AttachmentGroupView = viewOfGroup(AttachmentGroup);

export {
  AttachmentActionsView,
  AttachmentActionView,
  AttachmentContentView,
  AttachmentDescriptionView,
  AttachmentGroupView,
  AttachmentMediaView,
  AttachmentTitleView,
  AttachmentView,
};
