import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import type { ElementViewProps } from "@/editor/react/index.ts";
import { PartText } from "../part-text.tsx";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import type { avatar, avatarFallback, avatarImage } from "./avatar.ts";

function AvatarView({ props, attributes, children }: ElementViewProps<typeof avatar>) {
  return (
    // Its parts follow the radius of the whole, which is a circle until it's changed.
    <Avatar {...attributes} size={props.size} className="after:rounded-[inherit]">
      {children}
    </Avatar>
  );
}

function AvatarImageView({ props, attributes }: ElementViewProps<typeof avatarImage>) {
  if (!props.src) return null;
  return (
    <AvatarImage {...attributes} src={props.src} alt={props.alt} className="rounded-[inherit]" />
  );
}

function AvatarFallbackView({ props, attributes }: ElementViewProps<typeof avatarFallback>) {
  return (
    <AvatarFallback {...attributes} className="rounded-[inherit]">
      <PartText>{props.text}</PartText>
    </AvatarFallback>
  );
}

const AvatarBadgeView = viewOfShape(AvatarBadge);
const AvatarGroupView = viewOfGroup(AvatarGroup);
const AvatarGroupCountView = viewOfText(AvatarGroupCount);

export {
  AvatarBadgeView,
  AvatarFallbackView,
  AvatarGroupCountView,
  AvatarGroupView,
  AvatarImageView,
  AvatarView,
};
