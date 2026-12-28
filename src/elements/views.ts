import { defineViews } from "@/editor/react/index.ts";
import { BodyView } from "./layout/body.view.tsx";
import { BoxView } from "./layout/box.view.tsx";
import { RowView } from "./layout/row.view.tsx";
import { GridView } from "./layout/grid.view.tsx";
import {
  CardActionView,
  CardContentView,
  CardDescriptionView,
  CardFooterView,
  CardHeaderView,
  CardTitleView,
  CardView,
} from "./layout/card.view.tsx";
import { TabsContentView, TabsListView, TabsTriggerView, TabsView } from "./layout/tabs.view.tsx";
import {
  AccordionContentView,
  AccordionItemView,
  AccordionTriggerView,
  AccordionView,
} from "./layout/accordion.view.tsx";
import {
  CollapsibleContentView,
  CollapsibleTriggerView,
  CollapsibleView,
} from "./layout/collapsible.view.tsx";
import {
  CarouselContentView,
  CarouselItemView,
  CarouselNextView,
  CarouselPreviousView,
  CarouselView,
} from "./layout/carousel.view.tsx";
import {
  ResizableHandleView,
  ResizablePanelView,
  ResizableView,
} from "./layout/resizable.view.tsx";
import { ScrollAreaView } from "./layout/scroll-area.view.tsx";
import { SeparatorView } from "./layout/separator.view.tsx";
import { HeadingView } from "./basic/heading.view.tsx";
import { TextView } from "./basic/text.view.tsx";
import { LinkView } from "./basic/link.view.tsx";
import { ListItemView, ListView } from "./basic/list.view.tsx";
import { QuoteView } from "./basic/quote.view.tsx";
import { ImageView } from "./basic/image.view.tsx";
import { IconView } from "./basic/icon.view.tsx";
import { VideoView } from "./basic/video.view.tsx";
import { MapView } from "./basic/map.view.tsx";
import { CodeBlockView } from "./basic/code-block.view.tsx";
import { ButtonView } from "./form/button.view.tsx";
import {
  ButtonGroupSeparatorView,
  ButtonGroupTextView,
  ButtonGroupView,
} from "./form/button-group.view.tsx";
import { ToggleView } from "./form/toggle.view.tsx";
import { ToggleGroupItemView, ToggleGroupView } from "./form/toggle-group.view.tsx";
import {
  FieldContentView,
  FieldDescriptionView,
  FieldErrorView,
  FieldGroupView,
  FieldLabelView,
  FieldLegendView,
  FieldSeparatorView,
  FieldSetView,
  FieldTitleView,
  FieldView,
} from "./form/field.view.tsx";
import { LabelView } from "./form/label.view.tsx";
import { InputView } from "./form/input.view.tsx";
import {
  InputGroupAddonView,
  InputGroupButtonView,
  InputGroupIconView,
  InputGroupInputView,
  InputGroupTextareaView,
  InputGroupTextView,
  InputGroupView,
} from "./form/input-group.view.tsx";
import { TextareaView } from "./form/textarea.view.tsx";
import { NumberInputView } from "./form/number-input.view.tsx";
import {
  InputOtpGroupView,
  InputOtpSeparatorView,
  InputOtpSlotView,
  InputOtpView,
} from "./form/input-otp.view.tsx";
import {
  SelectContentView,
  SelectGroupView,
  SelectItemView,
  SelectLabelView,
  SelectSeparatorView,
  SelectTriggerView,
  SelectValueView,
  SelectView,
} from "./form/select.view.tsx";
import {
  ComboboxContentView,
  ComboboxEmptyView,
  ComboboxGroupView,
  ComboboxInputView,
  ComboboxItemView,
  ComboboxLabelView,
  ComboboxListView,
  ComboboxSeparatorView,
  ComboboxView,
} from "./form/combobox.view.tsx";
import { CheckboxView } from "./form/checkbox.view.tsx";
import { RadioGroupItemView, RadioGroupView } from "./form/radio-group.view.tsx";
import { SwitchView } from "./form/switch.view.tsx";
import { SliderView } from "./form/slider.view.tsx";
import { RatingView } from "./form/rating.view.tsx";
import { DatePickerView } from "./form/date-picker.view.tsx";
import { CalendarView } from "./form/calendar.view.tsx";
import { FileUploadView } from "./form/file-upload.view.tsx";
import { BadgeView } from "./display/badge.view.tsx";
import {
  AvatarBadgeView,
  AvatarFallbackView,
  AvatarGroupCountView,
  AvatarGroupView,
  AvatarImageView,
  AvatarView,
} from "./display/avatar.view.tsx";
import {
  AlertActionView,
  AlertDescriptionView,
  AlertIconView,
  AlertTitleView,
  AlertView,
} from "./display/alert.view.tsx";
import {
  ItemActionsView,
  ItemContentView,
  ItemDescriptionView,
  ItemFooterView,
  ItemGroupView,
  ItemHeaderView,
  ItemMediaView,
  ItemSeparatorView,
  ItemTitleView,
  ItemView,
} from "./display/item.view.tsx";
import {
  EmptyContentView,
  EmptyDescriptionView,
  EmptyHeaderView,
  EmptyMediaView,
  EmptyTitleView,
  EmptyView,
} from "./display/empty.view.tsx";
import { StatChangeView, StatLabelView, StatValueView, StatView } from "./display/stat.view.tsx";
import {
  TableBodyView,
  TableCaptionView,
  TableCellView,
  TableFooterView,
  TableHeaderView,
  TableHeadView,
  TableRowView,
  TableView,
} from "./display/table.view.tsx";
import { ChartView } from "./display/chart.view.tsx";
import {
  TimelineConnectorView,
  TimelineDescriptionView,
  TimelineItemView,
  TimelineMarkerView,
  TimelineTitleView,
  TimelineView,
} from "./display/timeline.view.tsx";
import { TreeItemView, TreeView } from "./display/tree.view.tsx";
import { ProgressLabelView, ProgressValueView, ProgressView } from "./display/progress.view.tsx";
import { SkeletonView } from "./display/skeleton.view.tsx";
import { SpinnerView } from "./display/spinner.view.tsx";
import { KbdGroupView, KbdView } from "./display/kbd.view.tsx";
import {
  DialogView,
  DialogCloseView,
  DialogContentView,
  DialogDescriptionView,
  DialogFooterView,
  DialogHeaderView,
  DialogTitleView,
  DialogTriggerView,
} from "./overlay/dialog.view.tsx";
import {
  AlertDialogView,
  AlertDialogActionView,
  AlertDialogCancelView,
  AlertDialogContentView,
  AlertDialogDescriptionView,
  AlertDialogFooterView,
  AlertDialogHeaderView,
  AlertDialogMediaView,
  AlertDialogTitleView,
  AlertDialogTriggerView,
} from "./overlay/alert-dialog.view.tsx";
import {
  SheetView,
  SheetCloseView,
  SheetContentView,
  SheetDescriptionView,
  SheetFooterView,
  SheetHeaderView,
  SheetTitleView,
  SheetTriggerView,
} from "./overlay/sheet.view.tsx";
import {
  DrawerView,
  DrawerCloseView,
  DrawerContentView,
  DrawerDescriptionView,
  DrawerFooterView,
  DrawerHeaderView,
  DrawerTitleView,
  DrawerTriggerView,
} from "./overlay/drawer.view.tsx";
import {
  PopoverView,
  PopoverContentView,
  PopoverDescriptionView,
  PopoverHeaderView,
  PopoverTitleView,
  PopoverTriggerView,
} from "./overlay/popover.view.tsx";
import {
  HoverCardView,
  HoverCardContentView,
  HoverCardTriggerView,
} from "./overlay/hover-card.view.tsx";
import { TooltipView, TooltipContentView, TooltipTriggerView } from "./overlay/tooltip.view.tsx";
import {
  ContextMenuTriggerView,
  ContextMenuView,
  DropdownMenuTriggerView,
  DropdownMenuView,
  MenubarMenuView,
  MenubarTriggerView,
  MenubarView,
  MenuCheckboxItemView,
  MenuContentView,
  MenuGroupView,
  MenuItemView,
  MenuLabelView,
  MenuRadioGroupView,
  MenuRadioItemView,
  MenuSeparatorView,
  MenuShortcutView,
  MenuSubContentView,
  MenuSubTriggerView,
  MenuSubView,
} from "./overlay/menu.view.tsx";
import {
  CommandEmptyView,
  CommandGroupView,
  CommandInputView,
  CommandItemView,
  CommandListView,
  CommandSeparatorView,
  CommandShortcutView,
  CommandView,
} from "./overlay/command.view.tsx";
import { ToastView } from "./overlay/toast.view.tsx";
import { NavbarView } from "./navigation/navbar.view.tsx";
import { AppBarView } from "./navigation/app-bar.view.tsx";
import { TabBarItemView, TabBarView } from "./navigation/tab-bar.view.tsx";
import {
  SidebarContentView,
  SidebarFooterView,
  SidebarGroupActionView,
  SidebarGroupContentView,
  SidebarGroupLabelView,
  SidebarGroupView,
  SidebarHeaderView,
  SidebarMenuActionView,
  SidebarMenuBadgeView,
  SidebarMenuButtonView,
  SidebarMenuItemView,
  SidebarMenuSubButtonView,
  SidebarMenuSubItemView,
  SidebarMenuSubView,
  SidebarMenuView,
  SidebarSeparatorView,
  SidebarView,
} from "./navigation/sidebar.view.tsx";
import {
  NavigationMenuContentView,
  NavigationMenuItemView,
  NavigationMenuLinkView,
  NavigationMenuListView,
  NavigationMenuTriggerView,
  NavigationMenuView,
} from "./navigation/navigation-menu.view.tsx";
import {
  BreadcrumbEllipsisView,
  BreadcrumbItemView,
  BreadcrumbLinkView,
  BreadcrumbListView,
  BreadcrumbPageView,
  BreadcrumbSeparatorView,
  BreadcrumbView,
} from "./navigation/breadcrumb.view.tsx";
import {
  PaginationContentView,
  PaginationEllipsisView,
  PaginationItemView,
  PaginationLinkView,
  PaginationNextView,
  PaginationPreviousView,
  PaginationView,
} from "./navigation/pagination.view.tsx";
import { StepperItemView, StepperTitleView, StepperView } from "./navigation/stepper.view.tsx";
import {
  MessageAvatarView,
  MessageContentView,
  MessageFooterView,
  MessageGroupView,
  MessageHeaderView,
  MessageView,
} from "./chat/message.view.tsx";
import {
  BubbleContentView,
  BubbleGroupView,
  BubbleReactionsView,
  BubbleView,
} from "./chat/bubble.view.tsx";
import {
  AttachmentActionsView,
  AttachmentActionView,
  AttachmentContentView,
  AttachmentDescriptionView,
  AttachmentGroupView,
  AttachmentMediaView,
  AttachmentTitleView,
  AttachmentView,
} from "./chat/attachment.view.tsx";
import { MarkerContentView, MarkerIconView, MarkerView } from "./chat/marker.view.tsx";
import {
  TraceCollapsibleContentView,
  TraceCollapsibleTriggerView,
  TraceCollapsibleView,
  TraceDescriptionView,
  TraceIconView,
  TraceLineView,
  TraceTitleView,
  TraceView,
} from "./chat/trace.view.tsx";
import {
  QuestionnaireActionsView,
  QuestionnaireChoicesView,
  QuestionnaireChoiceView,
  QuestionnaireDescriptionView,
  QuestionnaireErrorView,
  QuestionnaireInputView,
  QuestionnaireItemView,
  QuestionnaireNextView,
  QuestionnairePreviousView,
  QuestionnaireProgressView,
  QuestionnaireSkipView,
  QuestionnaireSubmitView,
  QuestionnaireTitleView,
  QuestionnaireView,
} from "./chat/questionnaire.view.tsx";
import { MessageInputView } from "./chat/message-input.view.tsx";
import { elements } from "./index.ts";

// What an element is made of when it's added is in its children, nested like its shadcn component.
const views = defineViews(elements, {
  body: { view: BodyView },
  box: { view: BoxView },
  row: {
    view: RowView,
    children: [
      { view: ButtonView, props: { text: "Save" } },
      { view: ButtonView, props: { text: "Cancel", variant: "outline" } },
    ],
  },
  grid: {
    view: GridView,
    children: [
      {
        view: CardView,
        children: [
          {
            view: CardHeaderView,
            children: [
              { view: CardTitleView, props: { text: "Card 1" } },
              { view: CardDescriptionView },
            ],
          },
        ],
      },
      {
        view: CardView,
        children: [
          {
            view: CardHeaderView,
            children: [
              { view: CardTitleView, props: { text: "Card 2" } },
              { view: CardDescriptionView },
            ],
          },
        ],
      },
    ],
  },
  card: {
    view: CardView,
    children: [
      {
        view: CardHeaderView,
        children: [
          { view: CardTitleView },
          { view: CardDescriptionView },
          {
            view: CardActionView,
            children: [
              { view: ButtonView, props: { text: "Action", variant: "outline", size: "sm" } },
            ],
          },
        ],
      },
      { view: CardContentView },
      { view: CardFooterView, props: { text: "Card footer" } },
    ],
  },
  "card-header": {
    view: CardHeaderView,
    children: [{ view: CardTitleView }, { view: CardDescriptionView }],
  },
  "card-title": { view: CardTitleView },
  "card-description": { view: CardDescriptionView },
  "card-action": { view: CardActionView },
  "card-content": { view: CardContentView },
  "card-footer": { view: CardFooterView },
  tabs: {
    view: TabsView,
    children: [
      {
        view: TabsListView,
        children: [
          { view: TabsTriggerView, props: { text: "Account" } },
          { view: TabsTriggerView, props: { text: "Password" } },
        ],
      },
      { view: TabsContentView, props: { text: "Make changes to your account here." } },
      { view: TabsContentView, props: { text: "Change your password here." } },
    ],
  },
  "tabs-list": { view: TabsListView },
  "tabs-trigger": { view: TabsTriggerView, repeats: true },
  "tabs-content": { view: TabsContentView, repeats: true },
  accordion: {
    view: AccordionView,
    children: [
      {
        view: AccordionItemView,
        children: [
          { view: AccordionTriggerView, props: { text: "Is it accessible?" } },
          {
            view: AccordionContentView,
            props: { text: "Yes. It adheres to the WAI-ARIA design pattern." },
          },
        ],
      },
      {
        view: AccordionItemView,
        props: { open: false },
        children: [
          { view: AccordionTriggerView, props: { text: "Is it styled?" } },
          {
            view: AccordionContentView,
            props: { text: "Yes. It comes with default styles that match the other components." },
          },
        ],
      },
    ],
  },
  "accordion-item": {
    view: AccordionItemView,
    repeats: true,
    children: [{ view: AccordionTriggerView }, { view: AccordionContentView }],
  },
  "accordion-trigger": { view: AccordionTriggerView },
  "accordion-content": { view: AccordionContentView },
  collapsible: {
    view: CollapsibleView,
    children: [{ view: CollapsibleTriggerView }, { view: CollapsibleContentView }],
  },
  "collapsible-trigger": { view: CollapsibleTriggerView },
  "collapsible-content": { view: CollapsibleContentView },
  carousel: {
    view: CarouselView,
    children: [
      {
        view: CarouselContentView,
        children: [
          {
            view: CarouselItemView,
            children: [
              {
                view: CardView,
                children: [
                  {
                    view: CardContentView,
                    props: {
                      text: "1",
                      style: {
                        position: "relative",
                        height: "160px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "30px",
                        fontWeight: "600",
                      },
                    },
                  },
                ],
              },
            ],
          },
          {
            view: CarouselItemView,
            children: [
              {
                view: CardView,
                children: [
                  {
                    view: CardContentView,
                    props: {
                      text: "2",
                      style: {
                        position: "relative",
                        height: "160px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "30px",
                        fontWeight: "600",
                      },
                    },
                  },
                ],
              },
            ],
          },
          {
            view: CarouselItemView,
            children: [
              {
                view: CardView,
                children: [
                  {
                    view: CardContentView,
                    props: {
                      text: "3",
                      style: {
                        position: "relative",
                        height: "160px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "30px",
                        fontWeight: "600",
                      },
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
      { view: CarouselPreviousView },
      { view: CarouselNextView },
    ],
  },
  "carousel-content": { view: CarouselContentView },
  "carousel-item": {
    view: CarouselItemView,
    repeats: true,
    children: [{ view: CardView, children: [{ view: CardContentView }] }],
  },
  "carousel-previous": { view: CarouselPreviousView },
  "carousel-next": { view: CarouselNextView },
  resizable: {
    view: ResizableView,
    children: [
      { view: ResizablePanelView, props: { text: "One" } },
      { view: ResizableHandleView },
      { view: ResizablePanelView, props: { text: "Two" } },
    ],
  },
  "resizable-panel": { view: ResizablePanelView, repeats: true },
  "resizable-handle": { view: ResizableHandleView, repeats: true },
  "scroll-area": {
    view: ScrollAreaView,
    children: [
      { view: HeadingView, props: { text: "Tags", level: "h4" } },
      { view: TextView, props: { text: "v1.2.0-beta.1" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.2" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.3" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.4" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.5" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.6" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.7" } },
      { view: SeparatorView },
      { view: TextView, props: { text: "v1.2.0-beta.8" } },
      { view: SeparatorView },
    ],
  },
  separator: { view: SeparatorView },
  heading: { view: HeadingView },
  text: { view: TextView },
  link: { view: LinkView },
  list: {
    view: ListView,
    children: [
      { view: ListItemView, props: { text: "First item" } },
      { view: ListItemView, props: { text: "Second item" } },
      { view: ListItemView, props: { text: "Third item" } },
    ],
  },
  "list-item": { view: ListItemView, repeats: true },
  quote: { view: QuoteView },
  image: { view: ImageView },
  icon: { view: IconView },
  video: { view: VideoView },
  map: { view: MapView },
  "code-block": { view: CodeBlockView },
  button: { view: ButtonView },
  "button-group": {
    view: ButtonGroupView,
    children: [
      { view: ButtonView, props: { text: "Archive", variant: "outline" } },
      { view: ButtonView, props: { text: "Report", variant: "outline" } },
      { view: ButtonView, props: { text: "Snooze", variant: "outline" } },
    ],
  },
  "button-group-separator": { view: ButtonGroupSeparatorView, repeats: true },
  "button-group-text": { view: ButtonGroupTextView, repeats: true },
  toggle: { view: ToggleView },
  "toggle-group": {
    view: ToggleGroupView,
    children: [
      { view: ToggleGroupItemView, props: { text: "A", pressed: true } },
      { view: ToggleGroupItemView, props: { text: "B" } },
      { view: ToggleGroupItemView, props: { text: "C" } },
    ],
  },
  "toggle-group-item": { view: ToggleGroupItemView, repeats: true },
  field: {
    view: FieldView,
    children: [
      { view: FieldLabelView, props: { text: "Email" } },
      { view: InputView, props: { type: "email", placeholder: "you@example.com" } },
      { view: FieldDescriptionView, props: { text: "We'll never share it." } },
    ],
  },
  "field-content": { view: FieldContentView },
  "field-label": { view: FieldLabelView },
  "field-title": { view: FieldTitleView },
  "field-description": { view: FieldDescriptionView },
  "field-error": { view: FieldErrorView },
  "field-group": {
    view: FieldGroupView,
    children: [
      {
        view: FieldView,
        children: [
          { view: FieldLabelView, props: { text: "Name" } },
          { view: InputView, props: { placeholder: "Evil Rabbit" } },
        ],
      },
      {
        view: FieldView,
        children: [
          { view: FieldLabelView, props: { text: "Email" } },
          { view: InputView, props: { type: "email", placeholder: "you@example.com" } },
        ],
      },
    ],
  },
  "field-separator": { view: FieldSeparatorView, repeats: true },
  "field-set": {
    view: FieldSetView,
    children: [
      { view: FieldLegendView, props: { text: "Profile" } },
      { view: FieldDescriptionView, props: { text: "This appears on invoices and emails." } },
      {
        view: FieldGroupView,
        children: [
          {
            view: FieldView,
            children: [
              { view: FieldLabelView, props: { text: "Full name" } },
              { view: InputView, props: { placeholder: "Evil Rabbit" } },
            ],
          },
          {
            view: FieldView,
            props: { orientation: "horizontal" },
            children: [
              { view: SwitchView },
              { view: FieldLabelView, props: { text: "Subscribe to the newsletter" } },
            ],
          },
        ],
      },
    ],
  },
  "field-legend": { view: FieldLegendView },
  label: { view: LabelView },
  input: { view: InputView },
  "input-group": {
    view: InputGroupView,
    children: [
      { view: InputGroupInputView },
      { view: InputGroupAddonView, children: [{ view: InputGroupIconView }] },
      {
        view: InputGroupAddonView,
        props: { align: "inline-end" },
        children: [{ view: InputGroupButtonView }],
      },
    ],
  },
  "input-group-input": { view: InputGroupInputView },
  "input-group-textarea": { view: InputGroupTextareaView },
  "input-group-addon": { view: InputGroupAddonView, repeats: true },
  "input-group-icon": { view: InputGroupIconView, repeats: true },
  "input-group-text": { view: InputGroupTextView, repeats: true },
  "input-group-button": { view: InputGroupButtonView, repeats: true },
  textarea: { view: TextareaView },
  "number-input": { view: NumberInputView },
  "input-otp": {
    view: InputOtpView,
    children: [
      {
        view: InputOtpGroupView,
        children: [
          { view: InputOtpSlotView },
          { view: InputOtpSlotView },
          { view: InputOtpSlotView },
        ],
      },
      { view: InputOtpSeparatorView },
      {
        view: InputOtpGroupView,
        children: [
          { view: InputOtpSlotView },
          { view: InputOtpSlotView },
          { view: InputOtpSlotView },
        ],
      },
    ],
  },
  "input-otp-group": {
    view: InputOtpGroupView,
    repeats: true,
    children: [{ view: InputOtpSlotView }, { view: InputOtpSlotView }, { view: InputOtpSlotView }],
  },
  "input-otp-slot": { view: InputOtpSlotView, repeats: true },
  "input-otp-separator": { view: InputOtpSeparatorView, repeats: true },
  select: {
    view: SelectView,
    children: [
      { view: SelectTriggerView, children: [{ view: SelectValueView }] },
      {
        view: SelectContentView,
        children: [
          {
            view: SelectGroupView,
            children: [
              { view: SelectItemView, props: { text: "Light" } },
              { view: SelectItemView, props: { text: "Dark" } },
              { view: SelectItemView, props: { text: "System" } },
            ],
          },
        ],
      },
    ],
  },
  "select-trigger": { view: SelectTriggerView, children: [{ view: SelectValueView }] },
  "select-value": { view: SelectValueView },
  "select-content": { view: SelectContentView },
  "select-group": {
    view: SelectGroupView,
    repeats: true,
    children: [{ view: SelectLabelView }, { view: SelectItemView }],
  },
  "select-label": { view: SelectLabelView },
  "select-item": { view: SelectItemView, repeats: true },
  "select-separator": { view: SelectSeparatorView, repeats: true },
  combobox: {
    view: ComboboxView,
    children: [
      { view: ComboboxInputView },
      {
        view: ComboboxContentView,
        children: [
          { view: ComboboxEmptyView },
          {
            view: ComboboxListView,
            children: [
              { view: ComboboxItemView, props: { text: "Next.js" } },
              { view: ComboboxItemView, props: { text: "SvelteKit" } },
              { view: ComboboxItemView, props: { text: "Nuxt.js" } },
              { view: ComboboxItemView, props: { text: "Remix" } },
              { view: ComboboxItemView, props: { text: "Astro" } },
            ],
          },
        ],
      },
    ],
  },
  "combobox-input": { view: ComboboxInputView },
  "combobox-content": { view: ComboboxContentView },
  "combobox-empty": { view: ComboboxEmptyView },
  "combobox-list": { view: ComboboxListView },
  "combobox-group": {
    view: ComboboxGroupView,
    repeats: true,
    children: [{ view: ComboboxLabelView }, { view: ComboboxItemView }],
  },
  "combobox-label": { view: ComboboxLabelView },
  "combobox-item": { view: ComboboxItemView, repeats: true },
  "combobox-separator": { view: ComboboxSeparatorView, repeats: true },
  checkbox: { view: CheckboxView },
  "radio-group": {
    view: RadioGroupView,
    children: [
      {
        view: FieldView,
        props: { orientation: "horizontal" },
        children: [
          { view: RadioGroupItemView, props: { checked: true } },
          { view: FieldLabelView, props: { text: "Option One" } },
        ],
      },
      {
        view: FieldView,
        props: { orientation: "horizontal" },
        children: [
          { view: RadioGroupItemView },
          { view: FieldLabelView, props: { text: "Option Two" } },
        ],
      },
    ],
  },
  "radio-group-item": { view: RadioGroupItemView, repeats: true },
  switch: { view: SwitchView },
  slider: { view: SliderView },
  rating: { view: RatingView },
  "date-picker": { view: DatePickerView },
  calendar: { view: CalendarView },
  "file-upload": { view: FileUploadView },
  badge: { view: BadgeView },
  avatar: { view: AvatarView, children: [{ view: AvatarImageView }, { view: AvatarFallbackView }] },
  "avatar-image": { view: AvatarImageView },
  "avatar-fallback": { view: AvatarFallbackView },
  "avatar-badge": { view: AvatarBadgeView },
  "avatar-group": {
    view: AvatarGroupView,
    children: [
      { view: AvatarView, children: [{ view: AvatarFallbackView, props: { text: "CN" } }] },
      { view: AvatarView, children: [{ view: AvatarFallbackView, props: { text: "LR" } }] },
      { view: AvatarView, children: [{ view: AvatarFallbackView, props: { text: "ER" } }] },
      { view: AvatarGroupCountView },
    ],
  },
  "avatar-group-count": { view: AvatarGroupCountView },
  alert: {
    view: AlertView,
    children: [
      { view: AlertIconView },
      { view: AlertTitleView },
      {
        view: AlertDescriptionView,
        props: { text: "You can add components and dependencies to your app using the cli." },
      },
      {
        view: AlertActionView,
        children: [{ view: ButtonView, props: { text: "Enable", variant: "outline", size: "xs" } }],
      },
    ],
  },
  "alert-icon": { view: AlertIconView },
  "alert-title": { view: AlertTitleView },
  "alert-description": { view: AlertDescriptionView },
  "alert-action": { view: AlertActionView },
  item: {
    view: ItemView,
    children: [
      { view: ItemMediaView },
      { view: ItemContentView, children: [{ view: ItemTitleView }, { view: ItemDescriptionView }] },
      {
        view: ItemActionsView,
        children: [{ view: ButtonView, props: { text: "Action", variant: "outline", size: "sm" } }],
      },
    ],
  },
  "item-header": { view: ItemHeaderView },
  "item-media": { view: ItemMediaView },
  "item-content": {
    view: ItemContentView,
    children: [{ view: ItemTitleView }, { view: ItemDescriptionView }],
  },
  "item-title": { view: ItemTitleView },
  "item-description": { view: ItemDescriptionView },
  "item-actions": { view: ItemActionsView },
  "item-footer": { view: ItemFooterView },
  "item-group": {
    view: ItemGroupView,
    children: [
      {
        view: ItemView,
        children: [
          {
            view: ItemContentView,
            children: [
              { view: ItemTitleView, props: { text: "First" } },
              { view: ItemDescriptionView },
            ],
          },
        ],
      },
      {
        view: ItemView,
        children: [
          {
            view: ItemContentView,
            children: [
              { view: ItemTitleView, props: { text: "Second" } },
              { view: ItemDescriptionView },
            ],
          },
        ],
      },
    ],
  },
  "item-separator": { view: ItemSeparatorView, repeats: true },
  empty: {
    view: EmptyView,
    children: [
      {
        view: EmptyHeaderView,
        children: [
          { view: EmptyMediaView },
          { view: EmptyTitleView },
          { view: EmptyDescriptionView },
        ],
      },
      { view: EmptyContentView, children: [{ view: ButtonView, props: { text: "Add data" } }] },
    ],
  },
  "empty-header": {
    view: EmptyHeaderView,
    children: [{ view: EmptyTitleView }, { view: EmptyDescriptionView }],
  },
  "empty-media": { view: EmptyMediaView },
  "empty-title": { view: EmptyTitleView },
  "empty-description": { view: EmptyDescriptionView },
  "empty-content": { view: EmptyContentView },
  stat: {
    view: StatView,
    children: [{ view: StatLabelView }, { view: StatValueView }, { view: StatChangeView }],
  },
  "stat-label": { view: StatLabelView },
  "stat-value": { view: StatValueView },
  "stat-change": { view: StatChangeView },
  table: {
    view: TableView,
    children: [
      { view: TableCaptionView },
      {
        view: TableHeaderView,
        children: [
          {
            view: TableRowView,
            children: [
              { view: TableHeadView, props: { text: "Invoice" } },
              { view: TableHeadView, props: { text: "Status" } },
              { view: TableHeadView, props: { text: "Method" } },
              { view: TableHeadView, props: { text: "Amount", style: { textAlign: "right" } } },
            ],
          },
        ],
      },
      {
        view: TableBodyView,
        children: [
          {
            view: TableRowView,
            children: [
              { view: TableCellView, props: { text: "INV001" } },
              { view: TableCellView, props: { text: "Paid" } },
              { view: TableCellView, props: { text: "Credit Card" } },
              { view: TableCellView, props: { text: "$250.00", style: { textAlign: "right" } } },
            ],
          },
          {
            view: TableRowView,
            children: [
              { view: TableCellView, props: { text: "INV002" } },
              { view: TableCellView, props: { text: "Pending" } },
              { view: TableCellView, props: { text: "PayPal" } },
              { view: TableCellView, props: { text: "$150.00", style: { textAlign: "right" } } },
            ],
          },
        ],
      },
    ],
  },
  "table-caption": { view: TableCaptionView },
  "table-header": { view: TableHeaderView },
  "table-body": { view: TableBodyView },
  "table-footer": { view: TableFooterView },
  "table-row": { view: TableRowView, repeats: true },
  "table-head": { view: TableHeadView, repeats: true },
  "table-cell": { view: TableCellView, repeats: true },
  chart: { view: ChartView },
  timeline: {
    view: TimelineView,
    children: [
      {
        view: TimelineItemView,
        children: [
          { view: TimelineMarkerView },
          { view: TimelineConnectorView },
          { view: TimelineTitleView, props: { text: "Order placed" } },
          { view: TimelineDescriptionView, props: { text: "9:30 AM" } },
        ],
      },
      {
        view: TimelineItemView,
        children: [
          { view: TimelineMarkerView },
          { view: TimelineConnectorView },
          { view: TimelineTitleView, props: { text: "Shipped" } },
          { view: TimelineDescriptionView, props: { text: "2:10 PM" } },
        ],
      },
      {
        view: TimelineItemView,
        children: [
          { view: TimelineMarkerView },
          { view: TimelineConnectorView },
          { view: TimelineTitleView, props: { text: "Delivered" } },
          { view: TimelineDescriptionView, props: { text: "Tomorrow" } },
        ],
      },
    ],
  },
  "timeline-item": {
    view: TimelineItemView,
    repeats: true,
    children: [
      { view: TimelineMarkerView },
      { view: TimelineConnectorView },
      { view: TimelineTitleView },
      { view: TimelineDescriptionView },
    ],
  },
  "timeline-marker": { view: TimelineMarkerView },
  "timeline-connector": { view: TimelineConnectorView },
  "timeline-title": { view: TimelineTitleView },
  "timeline-description": { view: TimelineDescriptionView },
  tree: {
    view: TreeView,
    children: [
      {
        view: TreeItemView,
        props: { text: "src" },
        children: [
          {
            view: TreeItemView,
            props: { text: "components" },
            children: [{ view: TreeItemView, props: { text: "button.tsx" } }],
          },
          { view: TreeItemView, props: { text: "app.tsx" } },
        ],
      },
      { view: TreeItemView, props: { text: "package.json" } },
    ],
  },
  "tree-item": { view: TreeItemView, repeats: true },
  progress: {
    view: ProgressView,
    children: [{ view: ProgressLabelView }, { view: ProgressValueView }],
  },
  "progress-label": { view: ProgressLabelView },
  "progress-value": { view: ProgressValueView },
  skeleton: { view: SkeletonView },
  spinner: { view: SpinnerView },
  kbd: { view: KbdView },
  "kbd-group": {
    view: KbdGroupView,
    children: [
      { view: KbdView, props: { text: "Ctrl" } },
      { view: KbdView, props: { text: "K" } },
    ],
  },
  dialog: {
    view: DialogView,
    children: [
      { view: DialogTriggerView },
      {
        view: DialogContentView,
        children: [
          {
            view: DialogHeaderView,
            children: [{ view: DialogTitleView }, { view: DialogDescriptionView }],
          },
          {
            view: DialogFooterView,
            children: [{ view: DialogCloseView }, { view: ButtonView, props: { text: "Submit" } }],
          },
        ],
      },
    ],
  },
  "dialog-trigger": { view: DialogTriggerView },
  "dialog-content": { view: DialogContentView },
  "dialog-header": {
    view: DialogHeaderView,
    children: [{ view: DialogTitleView }, { view: DialogDescriptionView }],
  },
  "dialog-title": { view: DialogTitleView },
  "dialog-description": { view: DialogDescriptionView },
  "dialog-footer": { view: DialogFooterView },
  "dialog-close": { view: DialogCloseView },
  "alert-dialog": {
    view: AlertDialogView,
    children: [
      { view: AlertDialogTriggerView },
      {
        view: AlertDialogContentView,
        children: [
          {
            view: AlertDialogHeaderView,
            children: [{ view: AlertDialogTitleView }, { view: AlertDialogDescriptionView }],
          },
          {
            view: AlertDialogFooterView,
            children: [{ view: AlertDialogCancelView }, { view: AlertDialogActionView }],
          },
        ],
      },
    ],
  },
  "alert-dialog-trigger": { view: AlertDialogTriggerView },
  "alert-dialog-content": { view: AlertDialogContentView },
  "alert-dialog-header": {
    view: AlertDialogHeaderView,
    children: [{ view: AlertDialogTitleView }, { view: AlertDialogDescriptionView }],
  },
  "alert-dialog-media": { view: AlertDialogMediaView },
  "alert-dialog-title": { view: AlertDialogTitleView },
  "alert-dialog-description": { view: AlertDialogDescriptionView },
  "alert-dialog-footer": {
    view: AlertDialogFooterView,
    children: [{ view: AlertDialogCancelView }, { view: AlertDialogActionView }],
  },
  "alert-dialog-cancel": { view: AlertDialogCancelView },
  "alert-dialog-action": { view: AlertDialogActionView },
  sheet: {
    view: SheetView,
    children: [
      { view: SheetTriggerView },
      {
        view: SheetContentView,
        children: [
          {
            view: SheetHeaderView,
            children: [{ view: SheetTitleView }, { view: SheetDescriptionView }],
          },
          {
            view: SheetFooterView,
            children: [
              { view: ButtonView, props: { text: "Submit", style: { width: "100%" } } },
              { view: SheetCloseView },
            ],
          },
        ],
      },
    ],
  },
  "sheet-trigger": { view: SheetTriggerView },
  "sheet-content": { view: SheetContentView },
  "sheet-header": {
    view: SheetHeaderView,
    children: [{ view: SheetTitleView }, { view: SheetDescriptionView }],
  },
  "sheet-title": { view: SheetTitleView },
  "sheet-description": { view: SheetDescriptionView },
  "sheet-footer": { view: SheetFooterView },
  "sheet-close": { view: SheetCloseView },
  drawer: {
    view: DrawerView,
    children: [
      { view: DrawerTriggerView },
      {
        view: DrawerContentView,
        children: [
          {
            view: DrawerHeaderView,
            children: [{ view: DrawerTitleView }, { view: DrawerDescriptionView }],
          },
          {
            view: DrawerFooterView,
            children: [
              { view: ButtonView, props: { text: "Submit", style: { width: "100%" } } },
              { view: DrawerCloseView },
            ],
          },
        ],
      },
    ],
  },
  "drawer-trigger": { view: DrawerTriggerView },
  "drawer-content": { view: DrawerContentView },
  "drawer-header": {
    view: DrawerHeaderView,
    children: [{ view: DrawerTitleView }, { view: DrawerDescriptionView }],
  },
  "drawer-title": { view: DrawerTitleView },
  "drawer-description": { view: DrawerDescriptionView },
  "drawer-footer": { view: DrawerFooterView },
  "drawer-close": { view: DrawerCloseView },
  popover: {
    view: PopoverView,
    children: [
      { view: PopoverTriggerView },
      {
        view: PopoverContentView,
        children: [
          {
            view: PopoverHeaderView,
            children: [{ view: PopoverTitleView }, { view: PopoverDescriptionView }],
          },
        ],
      },
    ],
  },
  "popover-trigger": { view: PopoverTriggerView },
  "popover-content": { view: PopoverContentView },
  "popover-header": {
    view: PopoverHeaderView,
    children: [{ view: PopoverTitleView }, { view: PopoverDescriptionView }],
  },
  "popover-title": { view: PopoverTitleView },
  "popover-description": { view: PopoverDescriptionView },
  "hover-card": {
    view: HoverCardView,
    children: [{ view: HoverCardTriggerView }, { view: HoverCardContentView }],
  },
  "hover-card-trigger": { view: HoverCardTriggerView },
  "hover-card-content": { view: HoverCardContentView },
  tooltip: {
    view: TooltipView,
    children: [{ view: TooltipTriggerView }, { view: TooltipContentView }],
  },
  "tooltip-trigger": { view: TooltipTriggerView },
  "tooltip-content": { view: TooltipContentView },
  "dropdown-menu": {
    view: DropdownMenuView,
    children: [
      { view: DropdownMenuTriggerView },
      {
        view: MenuContentView,
        children: [
          {
            view: MenuGroupView,
            children: [
              { view: MenuLabelView, props: { text: "My Account" } },
              {
                view: MenuItemView,
                props: { text: "Profile" },
                children: [{ view: MenuShortcutView, props: { text: "⇧⌘P" } }],
              },
              {
                view: MenuItemView,
                props: { text: "Billing" },
                children: [{ view: MenuShortcutView, props: { text: "⌘B" } }],
              },
            ],
          },
          { view: MenuSeparatorView },
          {
            view: MenuGroupView,
            children: [
              { view: MenuItemView, props: { text: "Team" } },
              { view: MenuItemView, props: { text: "Subscription" } },
            ],
          },
        ],
      },
    ],
  },
  "dropdown-menu-trigger": { view: DropdownMenuTriggerView },
  "context-menu": {
    view: ContextMenuView,
    children: [
      { view: ContextMenuTriggerView },
      {
        view: MenuContentView,
        children: [
          {
            view: MenuGroupView,
            children: [
              { view: MenuItemView, props: { text: "Profile" } },
              { view: MenuItemView, props: { text: "Billing" } },
              { view: MenuItemView, props: { text: "Team" } },
              { view: MenuItemView, props: { text: "Subscription" } },
            ],
          },
        ],
      },
    ],
  },
  "context-menu-trigger": { view: ContextMenuTriggerView },
  menubar: {
    view: MenubarView,
    children: [
      {
        view: MenubarMenuView,
        children: [
          { view: MenubarTriggerView, props: { text: "File" } },
          {
            view: MenuContentView,
            children: [
              {
                view: MenuGroupView,
                children: [
                  {
                    view: MenuItemView,
                    props: { text: "New Tab" },
                    children: [{ view: MenuShortcutView, props: { text: "⌘T" } }],
                  },
                  { view: MenuItemView, props: { text: "New Window" } },
                ],
              },
              { view: MenuSeparatorView },
              {
                view: MenuGroupView,
                children: [
                  { view: MenuItemView, props: { text: "Share" } },
                  { view: MenuItemView, props: { text: "Print" } },
                ],
              },
            ],
          },
        ],
      },
      {
        view: MenubarMenuView,
        children: [
          { view: MenubarTriggerView, props: { text: "Edit" } },
          {
            view: MenuContentView,
            children: [
              {
                view: MenuGroupView,
                children: [
                  {
                    view: MenuItemView,
                    props: { text: "Undo" },
                    children: [{ view: MenuShortcutView, props: { text: "⌘Z" } }],
                  },
                  {
                    view: MenuItemView,
                    props: { text: "Redo" },
                    children: [{ view: MenuShortcutView, props: { text: "⇧⌘Z" } }],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  "menubar-menu": {
    view: MenubarMenuView,
    repeats: true,
    children: [
      { view: MenubarTriggerView },
      {
        view: MenuContentView,
        children: [{ view: MenuGroupView, children: [{ view: MenuItemView }] }],
      },
    ],
  },
  "menubar-trigger": { view: MenubarTriggerView },
  "menu-content": {
    view: MenuContentView,
    children: [{ view: MenuGroupView, children: [{ view: MenuItemView }] }],
  },
  "menu-group": { view: MenuGroupView, repeats: true, children: [{ view: MenuItemView }] },
  "menu-label": { view: MenuLabelView },
  "menu-item": { view: MenuItemView, repeats: true },
  "menu-checkbox-item": { view: MenuCheckboxItemView, repeats: true },
  "menu-radio-group": {
    view: MenuRadioGroupView,
    repeats: true,
    children: [
      { view: MenuRadioItemView, props: { text: "Top", checked: true } },
      { view: MenuRadioItemView, props: { text: "Bottom" } },
    ],
  },
  "menu-radio-item": { view: MenuRadioItemView, repeats: true },
  "menu-shortcut": { view: MenuShortcutView },
  "menu-separator": { view: MenuSeparatorView, repeats: true },
  "menu-sub": {
    view: MenuSubView,
    repeats: true,
    children: [
      { view: MenuSubTriggerView },
      { view: MenuSubContentView, children: [{ view: MenuItemView }] },
    ],
  },
  "menu-sub-trigger": { view: MenuSubTriggerView },
  "menu-sub-content": { view: MenuSubContentView, children: [{ view: MenuItemView }] },
  command: {
    view: CommandView,
    children: [
      { view: CommandInputView },
      {
        view: CommandListView,
        children: [
          { view: CommandEmptyView },
          {
            view: CommandGroupView,
            props: { heading: "Suggestions" },
            children: [
              { view: CommandItemView, props: { text: "Calendar", startIcon: "calendar" } },
              { view: CommandItemView, props: { text: "Search Emoji", startIcon: "search" } },
              { view: CommandItemView, props: { text: "Calculator", startIcon: "calculator" } },
            ],
          },
          { view: CommandSeparatorView },
          {
            view: CommandGroupView,
            props: { heading: "Settings" },
            children: [
              {
                view: CommandItemView,
                props: { text: "Profile", startIcon: "user" },
                children: [{ view: CommandShortcutView, props: { text: "⌘P" } }],
              },
              {
                view: CommandItemView,
                props: { text: "Billing", startIcon: "credit card" },
                children: [{ view: CommandShortcutView, props: { text: "⌘B" } }],
              },
              {
                view: CommandItemView,
                props: { text: "Settings", startIcon: "settings" },
                children: [{ view: CommandShortcutView, props: { text: "⌘S" } }],
              },
            ],
          },
        ],
      },
    ],
  },
  "command-input": { view: CommandInputView },
  "command-list": { view: CommandListView },
  "command-empty": { view: CommandEmptyView },
  "command-group": { view: CommandGroupView, repeats: true, children: [{ view: CommandItemView }] },
  "command-item": { view: CommandItemView, repeats: true },
  "command-shortcut": { view: CommandShortcutView },
  "command-separator": { view: CommandSeparatorView, repeats: true },
  toast: { view: ToastView },
  navbar: {
    view: NavbarView,
    children: [
      { view: HeadingView, props: { text: "Acme", level: "h4" } },
      { view: LinkView, props: { text: "Products" } },
      { view: LinkView, props: { text: "Pricing" } },
      { view: ButtonView, props: { text: "Sign in", style: { marginLeft: "auto" } } },
    ],
  },
  "app-bar": {
    view: AppBarView,
    children: [
      {
        view: ButtonView,
        props: { text: "", startIcon: "arrow left", variant: "ghost", size: "lg" },
      },
      {
        view: TextView,
        props: { text: "Messages", style: { fontSize: "16px", fontWeight: "500" } },
      },
      {
        view: ButtonView,
        props: { text: "", startIcon: "ellipsis", variant: "ghost", size: "lg" },
      },
    ],
  },
  "tab-bar": {
    view: TabBarView,
    children: [
      { view: TabBarItemView, props: { text: "Home", icon: "house", current: true } },
      { view: TabBarItemView, props: { text: "Search", icon: "search" } },
      { view: TabBarItemView, props: { text: "Inbox", icon: "inbox" } },
      { view: TabBarItemView, props: { text: "Profile", icon: "user" } },
    ],
  },
  "tab-bar-item": { view: TabBarItemView, repeats: true },
  sidebar: {
    view: SidebarView,
    children: [
      { view: SidebarHeaderView, props: { text: "Acme Inc" } },
      {
        view: SidebarContentView,
        children: [
          {
            view: SidebarGroupView,
            children: [
              { view: SidebarGroupLabelView, props: { text: "Platform" } },
              {
                view: SidebarGroupContentView,
                children: [
                  {
                    view: SidebarMenuView,
                    children: [
                      {
                        view: SidebarMenuItemView,
                        children: [
                          {
                            view: SidebarMenuButtonView,
                            props: { text: "Dashboard", startIcon: "house", current: true },
                          },
                        ],
                      },
                      {
                        view: SidebarMenuItemView,
                        children: [
                          {
                            view: SidebarMenuButtonView,
                            props: { text: "Projects", startIcon: "folder" },
                          },
                        ],
                      },
                      {
                        view: SidebarMenuItemView,
                        children: [
                          {
                            view: SidebarMenuButtonView,
                            props: { text: "Team", startIcon: "users" },
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            view: SidebarGroupView,
            children: [
              { view: SidebarGroupLabelView, props: { text: "Settings" } },
              {
                view: SidebarGroupContentView,
                children: [
                  {
                    view: SidebarMenuView,
                    children: [
                      {
                        view: SidebarMenuItemView,
                        children: [
                          {
                            view: SidebarMenuButtonView,
                            props: { text: "Profile", startIcon: "user" },
                          },
                        ],
                      },
                      {
                        view: SidebarMenuItemView,
                        children: [
                          {
                            view: SidebarMenuButtonView,
                            props: { text: "Billing", startIcon: "credit card" },
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        view: SidebarFooterView,
        children: [
          {
            view: SidebarMenuView,
            children: [
              {
                view: SidebarMenuItemView,
                children: [
                  {
                    view: SidebarMenuButtonView,
                    props: { text: "Sofia Davis", startIcon: "account" },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  "sidebar-header": { view: SidebarHeaderView },
  "sidebar-content": { view: SidebarContentView },
  "sidebar-footer": { view: SidebarFooterView },
  "sidebar-separator": { view: SidebarSeparatorView, repeats: true },
  "sidebar-group": {
    view: SidebarGroupView,
    repeats: true,
    children: [
      { view: SidebarGroupLabelView },
      {
        view: SidebarGroupContentView,
        children: [
          {
            view: SidebarMenuView,
            children: [{ view: SidebarMenuItemView, children: [{ view: SidebarMenuButtonView }] }],
          },
        ],
      },
    ],
  },
  "sidebar-group-label": { view: SidebarGroupLabelView },
  "sidebar-group-action": { view: SidebarGroupActionView },
  "sidebar-group-content": { view: SidebarGroupContentView },
  "sidebar-menu": {
    view: SidebarMenuView,
    repeats: true,
    children: [{ view: SidebarMenuItemView, children: [{ view: SidebarMenuButtonView }] }],
  },
  "sidebar-menu-item": {
    view: SidebarMenuItemView,
    repeats: true,
    children: [{ view: SidebarMenuButtonView }],
  },
  "sidebar-menu-button": { view: SidebarMenuButtonView },
  "sidebar-menu-action": { view: SidebarMenuActionView },
  "sidebar-menu-badge": { view: SidebarMenuBadgeView },
  "sidebar-menu-sub": {
    view: SidebarMenuSubView,
    children: [{ view: SidebarMenuSubItemView, children: [{ view: SidebarMenuSubButtonView }] }],
  },
  "sidebar-menu-sub-item": {
    view: SidebarMenuSubItemView,
    repeats: true,
    children: [{ view: SidebarMenuSubButtonView }],
  },
  "sidebar-menu-sub-button": { view: SidebarMenuSubButtonView },
  "navigation-menu": {
    view: NavigationMenuView,
    children: [
      {
        view: NavigationMenuListView,
        children: [
          {
            view: NavigationMenuItemView,
            children: [
              { view: NavigationMenuTriggerView, props: { text: "Item One" } },
              {
                view: NavigationMenuContentView,
                children: [
                  { view: NavigationMenuLinkView, props: { text: "Link" } },
                  { view: NavigationMenuLinkView, props: { text: "Another link" } },
                ],
              },
            ],
          },
          {
            view: NavigationMenuItemView,
            children: [{ view: NavigationMenuLinkView, props: { text: "Documentation" } }],
          },
        ],
      },
    ],
  },
  "navigation-menu-list": { view: NavigationMenuListView },
  "navigation-menu-item": {
    view: NavigationMenuItemView,
    repeats: true,
    children: [
      { view: NavigationMenuTriggerView },
      { view: NavigationMenuContentView, children: [{ view: NavigationMenuLinkView }] },
    ],
  },
  "navigation-menu-trigger": { view: NavigationMenuTriggerView },
  "navigation-menu-content": { view: NavigationMenuContentView },
  "navigation-menu-link": { view: NavigationMenuLinkView, repeats: true },
  breadcrumb: {
    view: BreadcrumbView,
    children: [
      {
        view: BreadcrumbListView,
        children: [
          {
            view: BreadcrumbItemView,
            children: [{ view: BreadcrumbLinkView, props: { text: "Home" } }],
          },
          { view: BreadcrumbSeparatorView },
          {
            view: BreadcrumbItemView,
            children: [{ view: BreadcrumbLinkView, props: { text: "Components" } }],
          },
          { view: BreadcrumbSeparatorView },
          {
            view: BreadcrumbItemView,
            children: [{ view: BreadcrumbPageView, props: { text: "Breadcrumb" } }],
          },
        ],
      },
    ],
  },
  "breadcrumb-list": { view: BreadcrumbListView },
  "breadcrumb-item": {
    view: BreadcrumbItemView,
    repeats: true,
    children: [{ view: BreadcrumbLinkView }],
  },
  "breadcrumb-link": { view: BreadcrumbLinkView },
  "breadcrumb-page": { view: BreadcrumbPageView },
  "breadcrumb-ellipsis": { view: BreadcrumbEllipsisView },
  "breadcrumb-separator": { view: BreadcrumbSeparatorView, repeats: true },
  pagination: {
    view: PaginationView,
    children: [
      {
        view: PaginationContentView,
        children: [
          { view: PaginationItemView, children: [{ view: PaginationPreviousView }] },
          {
            view: PaginationItemView,
            children: [{ view: PaginationLinkView, props: { text: "1" } }],
          },
          {
            view: PaginationItemView,
            children: [{ view: PaginationLinkView, props: { text: "2", current: true } }],
          },
          {
            view: PaginationItemView,
            children: [{ view: PaginationLinkView, props: { text: "3" } }],
          },
          { view: PaginationItemView, children: [{ view: PaginationEllipsisView }] },
          { view: PaginationItemView, children: [{ view: PaginationNextView }] },
        ],
      },
    ],
  },
  "pagination-content": { view: PaginationContentView },
  "pagination-item": {
    view: PaginationItemView,
    repeats: true,
    children: [{ view: PaginationLinkView }],
  },
  "pagination-link": { view: PaginationLinkView },
  "pagination-previous": { view: PaginationPreviousView },
  "pagination-next": { view: PaginationNextView },
  "pagination-ellipsis": { view: PaginationEllipsisView },
  stepper: {
    view: StepperView,
    children: [
      { view: StepperItemView, children: [{ view: StepperTitleView, props: { text: "Address" } }] },
      {
        view: StepperItemView,
        children: [{ view: StepperTitleView, props: { text: "Shipping" } }],
      },
      { view: StepperItemView, children: [{ view: StepperTitleView, props: { text: "Payment" } }] },
    ],
  },
  "stepper-item": { view: StepperItemView, repeats: true, children: [{ view: StepperTitleView }] },
  "stepper-title": { view: StepperTitleView },
  "message-group": {
    view: MessageGroupView,
    children: [
      {
        view: MessageView,
        children: [
          {
            view: MessageAvatarView,
            children: [
              { view: AvatarView, children: [{ view: AvatarFallbackView, props: { text: "CN" } }] },
            ],
          },
          {
            view: MessageContentView,
            children: [
              {
                view: BubbleView,
                props: { variant: "muted" },
                children: [
                  { view: BubbleContentView, props: { text: "How can I help you today?" } },
                ],
              },
            ],
          },
        ],
      },
      {
        view: MessageView,
        props: { align: "end" },
        children: [
          {
            view: MessageContentView,
            children: [
              {
                view: BubbleView,
                props: { align: "end" },
                children: [{ view: BubbleContentView, props: { text: "Where is my order?" } }],
              },
              { view: MessageFooterView },
            ],
          },
        ],
      },
    ],
  },
  message: {
    view: MessageView,
    children: [
      {
        view: MessageAvatarView,
        children: [
          { view: AvatarView, children: [{ view: AvatarFallbackView, props: { text: "CN" } }] },
        ],
      },
      {
        view: MessageContentView,
        children: [
          {
            view: BubbleView,
            props: { variant: "muted" },
            children: [{ view: BubbleContentView, props: { text: "How can I help you today?" } }],
          },
        ],
      },
    ],
  },
  "message-avatar": { view: MessageAvatarView },
  "message-content": { view: MessageContentView },
  "message-header": { view: MessageHeaderView },
  "message-footer": { view: MessageFooterView },
  bubble: {
    view: BubbleView,
    children: [
      {
        view: BubbleContentView,
        props: { text: "I checked the registry output and removed the stale route." },
      },
      { view: BubbleReactionsView },
    ],
  },
  "bubble-content": { view: BubbleContentView },
  "bubble-reactions": { view: BubbleReactionsView },
  "bubble-group": {
    view: BubbleGroupView,
    children: [
      {
        view: BubbleView,
        props: { variant: "muted" },
        children: [{ view: BubbleContentView, props: { text: "I can help with that." } }],
      },
      {
        view: BubbleView,
        props: { variant: "muted" },
        children: [{ view: BubbleContentView, props: { text: "What's the order number?" } }],
      },
    ],
  },
  attachment: {
    view: AttachmentView,
    children: [
      { view: AttachmentMediaView },
      {
        view: AttachmentContentView,
        children: [{ view: AttachmentTitleView }, { view: AttachmentDescriptionView }],
      },
      { view: AttachmentActionsView, children: [{ view: AttachmentActionView }] },
    ],
  },
  "attachment-media": { view: AttachmentMediaView },
  "attachment-content": {
    view: AttachmentContentView,
    children: [{ view: AttachmentTitleView }, { view: AttachmentDescriptionView }],
  },
  "attachment-title": { view: AttachmentTitleView },
  "attachment-description": { view: AttachmentDescriptionView },
  "attachment-actions": { view: AttachmentActionsView, children: [{ view: AttachmentActionView }] },
  "attachment-action": { view: AttachmentActionView, repeats: true },
  "attachment-group": {
    view: AttachmentGroupView,
    children: [
      {
        view: AttachmentView,
        children: [
          { view: AttachmentMediaView },
          {
            view: AttachmentContentView,
            children: [
              { view: AttachmentTitleView, props: { text: "sales-dashboard.pdf" } },
              { view: AttachmentDescriptionView, props: { text: "PDF · 2.4 MB" } },
            ],
          },
        ],
      },
      {
        view: AttachmentView,
        children: [
          { view: AttachmentMediaView },
          {
            view: AttachmentContentView,
            children: [
              { view: AttachmentTitleView, props: { text: "notes.md" } },
              { view: AttachmentDescriptionView, props: { text: "Markdown · 4 KB" } },
            ],
          },
        ],
      },
    ],
  },
  marker: { view: MarkerView, children: [{ view: MarkerIconView }, { view: MarkerContentView }] },
  "marker-icon": { view: MarkerIconView },
  "marker-content": { view: MarkerContentView },
  trace: {
    view: TraceView,
    children: [
      {
        view: TraceLineView,
        children: [
          { view: TraceIconView, props: { icon: "search" } },
          { view: TraceTitleView, props: { text: "Searched for minimumReleaseAge" } },
          { view: TraceDescriptionView, props: { text: "4 results" } },
        ],
      },
      {
        view: TraceCollapsibleView,
        children: [
          {
            view: TraceCollapsibleTriggerView,
            children: [
              {
                view: TraceLineView,
                children: [
                  { view: TraceIconView, props: { icon: "terminal" } },
                  { view: TraceTitleView, props: { text: "Ran node --version" } },
                ],
              },
            ],
          },
          { view: TraceCollapsibleContentView, props: { text: "v24.18.0" } },
        ],
      },
    ],
  },
  "trace-line": {
    view: TraceLineView,
    repeats: true,
    children: [{ view: TraceIconView }, { view: TraceTitleView }],
  },
  "trace-icon": { view: TraceIconView },
  "trace-title": { view: TraceTitleView },
  "trace-description": { view: TraceDescriptionView },
  "trace-collapsible": {
    view: TraceCollapsibleView,
    repeats: true,
    children: [
      {
        view: TraceCollapsibleTriggerView,
        children: [{ view: TraceLineView, children: [{ view: TraceTitleView }] }],
      },
      { view: TraceCollapsibleContentView, props: { text: "What happened." } },
    ],
  },
  "trace-collapsible-trigger": {
    view: TraceCollapsibleTriggerView,
    children: [{ view: TraceLineView, children: [{ view: TraceTitleView }] }],
  },
  "trace-collapsible-content": { view: TraceCollapsibleContentView },
  questionnaire: {
    view: QuestionnaireView,
    children: [
      { view: QuestionnaireProgressView },
      {
        view: QuestionnaireItemView,
        children: [
          { view: QuestionnaireTitleView, props: { text: "What are you building?" } },
          {
            view: QuestionnaireChoicesView,
            children: [
              { view: QuestionnaireChoiceView, props: { text: "Website" } },
              { view: QuestionnaireChoiceView, props: { text: "Mobile app" } },
              { view: QuestionnaireChoiceView, props: { text: "Something else" } },
            ],
          },
        ],
      },
      {
        view: QuestionnaireItemView,
        children: [
          { view: QuestionnaireTitleView, props: { text: "How big is your team?" } },
          {
            view: QuestionnaireChoicesView,
            children: [
              { view: QuestionnaireChoiceView, props: { text: "Just me" } },
              { view: QuestionnaireChoiceView, props: { text: "2 to 10" } },
              { view: QuestionnaireChoiceView, props: { text: "More" } },
            ],
          },
        ],
      },
      {
        view: QuestionnaireActionsView,
        children: [
          { view: QuestionnairePreviousView },
          { view: QuestionnaireNextView },
          { view: QuestionnaireSubmitView },
        ],
      },
    ],
  },
  "questionnaire-progress": { view: QuestionnaireProgressView },
  "questionnaire-item": {
    view: QuestionnaireItemView,
    repeats: true,
    children: [
      { view: QuestionnaireTitleView },
      {
        view: QuestionnaireChoicesView,
        children: [
          { view: QuestionnaireChoiceView, props: { text: "One" } },
          { view: QuestionnaireChoiceView, props: { text: "Two" } },
        ],
      },
    ],
  },
  "questionnaire-title": { view: QuestionnaireTitleView },
  "questionnaire-description": { view: QuestionnaireDescriptionView },
  "questionnaire-choices": {
    view: QuestionnaireChoicesView,
    children: [
      { view: QuestionnaireChoiceView, props: { text: "One" } },
      { view: QuestionnaireChoiceView, props: { text: "Two" } },
    ],
  },
  "questionnaire-choice": { view: QuestionnaireChoiceView, repeats: true },
  "questionnaire-input": { view: QuestionnaireInputView },
  "questionnaire-error": { view: QuestionnaireErrorView },
  "questionnaire-actions": { view: QuestionnaireActionsView },
  "questionnaire-previous": { view: QuestionnairePreviousView },
  "questionnaire-skip": { view: QuestionnaireSkipView },
  "questionnaire-next": { view: QuestionnaireNextView },
  "questionnaire-submit": { view: QuestionnaireSubmitView },
  "message-input": {
    view: MessageInputView,
    children: [
      { view: InputGroupTextareaView },
      {
        view: InputGroupAddonView,
        props: { align: "block-end" },
        children: [
          { view: InputGroupButtonView, props: { text: "", startIcon: "paperclip" } },
          {
            view: InputGroupButtonView,
            props: {
              text: "",
              startIcon: "arrow up",
              variant: "default",
              style: { marginLeft: "auto" },
            },
          },
        ],
      },
    ],
  },
});

export { views };
