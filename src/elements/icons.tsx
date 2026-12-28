import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BellIcon,
  BookmarkIcon,
  BoxIcon,
  CalendarIcon,
  CameraIcon,
  ChartColumnIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  CircleHelpIcon,
  CircleUserIcon,
  ClockIcon,
  CloudIcon,
  CodeIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  EllipsisIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileIcon,
  FilterIcon,
  FolderIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  HouseIcon,
  ImageIcon,
  InboxIcon,
  InfoIcon,
  LinkIcon,
  LockIcon,
  LogOutIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MessageCircleIcon,
  MicIcon,
  MoonIcon,
  PaperclipIcon,
  PencilIcon,
  PhoneIcon,
  PlayIcon,
  PlusIcon,
  RocketIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  ShieldIcon,
  ShoppingCartIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  ThumbsUpIcon,
  Trash2Icon,
  TriangleAlertIcon,
  TruckIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  XIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react";
import { type ComponentProps, useMemo } from "react";
import { useAllIcons } from "./use-all-icons.ts";

// The ones that are always there, by the name that's kept in the page. The picker starts with the
// first of these.
const commonIcons = new Map<string, LucideIcon>(
  Object.entries({
    house: HouseIcon,
    search: SearchIcon,
    menu: MenuIcon,
    ellipsis: EllipsisIcon,
    settings: SettingsIcon,
    user: UserIcon,
    users: UsersIcon,
    account: CircleUserIcon,
    bell: BellIcon,
    inbox: InboxIcon,
    mail: MailIcon,
    message: MessageCircleIcon,
    send: SendIcon,
    phone: PhoneIcon,
    microphone: MicIcon,
    camera: CameraIcon,
    image: ImageIcon,
    play: PlayIcon,
    calendar: CalendarIcon,
    clock: ClockIcon,
    "map pin": MapPinIcon,
    globe: GlobeIcon,
    plus: PlusIcon,
    check: CheckIcon,
    close: XIcon,
    pencil: PencilIcon,
    trash: Trash2Icon,
    copy: CopyIcon,
    link: LinkIcon,
    "external link": ExternalLinkIcon,
    share: ShareIcon,
    download: DownloadIcon,
    upload: UploadIcon,
    filter: FilterIcon,
    "arrow left": ArrowLeftIcon,
    "arrow right": ArrowRightIcon,
    "chevron down": ChevronDownIcon,
    "chevron right": ChevronRightIcon,
    file: FileIcon,
    folder: FolderIcon,
    paperclip: PaperclipIcon,
    bookmark: BookmarkIcon,
    tag: TagIcon,
    heart: HeartIcon,
    star: StarIcon,
    "thumbs up": ThumbsUpIcon,
    "shopping cart": ShoppingCartIcon,
    "credit card": CreditCardIcon,
    wallet: WalletIcon,
    truck: TruckIcon,
    box: BoxIcon,
    gift: GiftIcon,
    chart: ChartColumnIcon,
    code: CodeIcon,
    cloud: CloudIcon,
    rocket: RocketIcon,
    sparkles: SparklesIcon,
    zap: ZapIcon,
    sun: SunIcon,
    moon: MoonIcon,
    eye: EyeIcon,
    lock: LockIcon,
    shield: ShieldIcon,
    "log out": LogOutIcon,
    info: InfoIcon,
    help: CircleHelpIcon,
    success: CircleCheckIcon,
    warning: TriangleAlertIcon,
  }),
);
// What people also call them, for the search.
const otherWords: Record<string, string> = {
  house: "home",
  menu: "hamburger",
  ellipsis: "more dots",
  settings: "gear cog",
  user: "person profile",
  users: "people team",
  account: "avatar profile",
  bell: "notification",
  mail: "email",
  message: "chat comment",
  phone: "call",
  image: "photo picture",
  clock: "time",
  "map pin": "location",
  globe: "world language",
  plus: "add",
  check: "done tick",
  pencil: "edit",
  trash: "delete remove bin",
  copy: "duplicate",
  star: "favorite rating",
  heart: "like favorite",
  "shopping cart": "basket",
  "log out": "sign out",
};

const commonNames = new Map([...commonIcons].map(([name, icon]) => [icon, name]));

type FoundIcon = { name: string; icon: LucideIcon };

// `ArrowDown01` is "arrow down 01", and `Grid2x2` is "grid 2x2".
const wordsOf = (key: string) =>
  key
    .replace(/([a-z\d])([A-Z])|([A-Z])(?=[A-Z][a-z])|([a-z]{2})(?=\d)/g, "$1$3$4 $2")
    .toLowerCase();

const nameOf = (key: string, icon: LucideIcon) => {
  const words = wordsOf(key);
  // Another one has this name here already, like "trash".
  return commonNames.get(icon) ?? (commonIcons.has(words) ? `${words} 1` : words);
};

// As it can be typed too, like "map-pin".
const spaced = (name: string) => name.trim().toLowerCase().replaceAll("-", " ");

const iconNamed = (name: string, all: Record<string, LucideIcon>) =>
  Object.entries(all).find(
    ([key, icon]) => wordsOf(key) === name || nameOf(key, icon) === name,
  )?.[1];

// The ones with all the words in their name, first those that start with it.
const findIcons = (search: string, all: Record<string, LucideIcon>): FoundIcon[] => {
  const query = spaced(search);
  const words = query.split(/\s+/);
  const found = new Map<LucideIcon, { name: string; rank: number }>();
  const add = (icon: LucideIcon, name: string, terms: string) => {
    if (!words.every((word) => terms.includes(word))) return;
    const rank = name === query ? 0 : terms.startsWith(query) ? 1 : 2;
    if (!found.has(icon)) found.set(icon, { name, rank });
  };
  for (const [name, icon] of commonIcons) {
    add(icon, name, `${name} ${otherWords[name] ?? ""}`);
  }
  for (const [key, icon] of Object.entries(all)) add(icon, nameOf(key, icon), wordsOf(key));
  return [...found]
    .map(([icon, { name, rank }]) => ({ icon, name, rank }))
    .sort((a, b) => a.rank - b.rank);
};

// Nothing without a name, for an element whose icon was taken off.
function NamedIcon({ name, ...props }: ComponentProps<"svg"> & { name: string }) {
  const words = spaced(name);
  const common = commonIcons.get(words);
  const { status, icons } = useAllIcons(words !== "" && !common);
  const Icon = useMemo(() => common ?? iconNamed(words, icons), [common, words, icons]);
  if (Icon) return <Icon aria-hidden {...props} />;
  // Keeps its place until it's loaded.
  const isLoading = words !== "" && status !== "ready" && status !== "failed";
  return isLoading ? <svg aria-hidden width={24} height={24} {...props} /> : null;
}

export { commonIcons, findIcons, NamedIcon };
