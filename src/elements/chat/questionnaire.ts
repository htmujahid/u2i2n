import { defineElement } from "@/editor/core/index.ts";
import { textProp } from "../part-props.ts";

const questionnaire = defineElement({
  key: "questionnaire",
  label: "Questionnaire",
  group: "Chat",
  tags: ["container"],
  props: {
    active: { type: "part", of: "questionnaire-item", label: "Question", group: "Properties" },
  },
  defaultProps: { active: "" },
});

// Which question it is, like "1 of 2".
const questionnaireProgress = defineElement({
  key: "questionnaire-progress",
  label: "Questionnaire progress",
  parent: "questionnaire",
  tags: ["shape"],
  props: {},
  defaultProps: {},
});

const questionnaireItem = defineElement({
  key: "questionnaire-item",
  label: "Questionnaire item",
  parent: "questionnaire",
  tags: ["container"],
  props: {
    multiple: { type: "select", label: "Picks", group: "Properties", options: ["one", "several"] },
    invalid: {
      type: "boolean",
      label: "Invalid",
      group: "Properties",
      shows: "questionnaire-error",
    },
  },
  defaultProps: { multiple: "one", invalid: false },
});

const questionnaireTitle = defineElement({
  key: "questionnaire-title",
  label: "Questionnaire title",
  parent: "questionnaire-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Question" },
});

const questionnaireDescription = defineElement({
  key: "questionnaire-description",
  label: "Questionnaire description",
  parent: "questionnaire-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Pick the one that fits best." },
});

const questionnaireChoices = defineElement({
  key: "questionnaire-choices",
  label: "Questionnaire choices",
  parent: "questionnaire-item",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const questionnaireChoice = defineElement({
  key: "questionnaire-choice",
  label: "Questionnaire choice",
  parent: "questionnaire-choices",
  tags: ["button"],
  props: {
    text: textProp,
    checked: { type: "boolean", label: "Checked", group: "Properties" },
  },
  defaultProps: { text: "Choice", checked: false },
});

const questionnaireInput = defineElement({
  key: "questionnaire-input",
  label: "Questionnaire input",
  parent: "questionnaire-choices",
  tags: ["control"],
  props: { placeholder: { type: "text", label: "Hint", group: "Content" } },
  defaultProps: { placeholder: "Something else" },
});

const questionnaireError = defineElement({
  key: "questionnaire-error",
  label: "Questionnaire error",
  parent: "questionnaire-item",
  tags: ["text"],
  props: { text: textProp },
  defaultProps: { text: "Pick an answer first." },
});

const questionnaireActions = defineElement({
  key: "questionnaire-actions",
  label: "Questionnaire actions",
  parent: "questionnaire",
  tags: ["container"],
  props: {},
  defaultProps: {},
});

const questionnairePrevious = defineElement({
  key: "questionnaire-previous",
  label: "Questionnaire previous",
  parent: "questionnaire-actions",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Previous" },
});

const questionnaireSkip = defineElement({
  key: "questionnaire-skip",
  label: "Questionnaire skip",
  parent: "questionnaire-actions",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Skip" },
});

const questionnaireNext = defineElement({
  key: "questionnaire-next",
  label: "Questionnaire next",
  parent: "questionnaire-actions",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Next" },
});

const questionnaireSubmit = defineElement({
  key: "questionnaire-submit",
  label: "Questionnaire submit",
  parent: "questionnaire-actions",
  tags: ["button"],
  props: { text: textProp },
  defaultProps: { text: "Submit" },
});

export {
  questionnaire,
  questionnaireActions,
  questionnaireChoice,
  questionnaireChoices,
  questionnaireDescription,
  questionnaireError,
  questionnaireInput,
  questionnaireItem,
  questionnaireNext,
  questionnairePrevious,
  questionnaireProgress,
  questionnaireSkip,
  questionnaireSubmit,
  questionnaireTitle,
};
