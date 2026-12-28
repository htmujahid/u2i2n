import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { viewOfGroup, viewOfText } from "../part-view.tsx";

const KbdView = viewOfText(Kbd);
const KbdGroupView = viewOfGroup(KbdGroup);

export { KbdGroupView, KbdView };
