import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfText } from "../part-view.tsx";
import type { message } from "./message.ts";

function MessageView({ props, attributes, children }: ElementViewProps<typeof message>) {
  return (
    <Message {...attributes} align={props.align}>
      {children}
    </Message>
  );
}

const MessageGroupView = viewOfGroup(MessageGroup);
const MessageAvatarView = viewOfText(MessageAvatar);
const MessageContentView = viewOfText(MessageContent);
const MessageHeaderView = viewOfText(MessageHeader);
const MessageFooterView = viewOfText(MessageFooter);

export {
  MessageAvatarView,
  MessageContentView,
  MessageFooterView,
  MessageGroupView,
  MessageHeaderView,
  MessageView,
};
