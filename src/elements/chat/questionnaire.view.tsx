import type { ComponentType, FormEvent, ReactNode } from "react";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { shownParts } from "@/editor/core/index.ts";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { viewOfGroup, viewOfShape, viewOfText } from "../part-view.tsx";
import type {
  questionnaire,
  questionnaireChoice,
  questionnaireInput,
  questionnaireItem,
} from "./questionnaire.ts";

const stay = (event: FormEvent) => event.preventDefault();

function QuestionnaireView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof questionnaire>) {
  const { node } = useViewState();
  const active = shownParts(node, "questionnaire-item", props.active)[0]?.id;
  return (
    // Starts over when the inspector changes the questions.
    <Questionnaire
      key={`${active} ${node.children.length}`}
      {...attributes}
      defaultItem={active}
      onSubmit={stay}
    >
      {children}
    </Questionnaire>
  );
}

function QuestionnaireItemView({
  props,
  attributes,
  children,
}: ElementViewProps<typeof questionnaireItem>) {
  const { node } = useViewState();
  return (
    <QuestionnaireItem
      {...attributes}
      name={node.id}
      multiple={props.multiple === "several"}
      invalid={props.invalid || undefined}
    >
      {children}
    </QuestionnaireItem>
  );
}

function QuestionnaireChoiceView({
  props,
  attributes,
}: ElementViewProps<typeof questionnaireChoice>) {
  const { node } = useViewState();
  return (
    <QuestionnaireChoice {...attributes} value={node.id} defaultChecked={props.checked}>
      {props.text}
    </QuestionnaireChoice>
  );
}

function QuestionnaireInputView({
  props,
  attributes,
}: ElementViewProps<typeof questionnaireInput>) {
  return (
    <QuestionnaireInput
      {...attributes}
      aria-label={props.placeholder || "Answer"}
      placeholder={props.placeholder}
    />
  );
}

const viewOfStep = (Step: ComponentType<{ children?: ReactNode }>) =>
  function StepPart({
    props,
    attributes,
  }: Pick<ElementViewProps, "attributes"> & { props: { text: string } }) {
    return <Step {...attributes}>{props.text}</Step>;
  };

const QuestionnaireProgressView = viewOfShape(QuestionnaireProgress);
const QuestionnaireTitleView = viewOfText(QuestionnaireTitle);
const QuestionnaireDescriptionView = viewOfText(QuestionnaireDescription);
const QuestionnaireChoicesView = viewOfGroup(QuestionnaireChoices);
const QuestionnaireErrorView = viewOfText(QuestionnaireError);
const QuestionnaireActionsView = viewOfGroup(QuestionnaireActions);
const QuestionnairePreviousView = viewOfStep(QuestionnairePrevious);
const QuestionnaireSkipView = viewOfStep(QuestionnaireSkip);
const QuestionnaireNextView = viewOfStep(QuestionnaireNext);
const QuestionnaireSubmitView = viewOfStep(QuestionnaireSubmit);

export {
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
};
