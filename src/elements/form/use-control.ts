import { createContext, useContext } from "react";

// The id that a field gives its control, so its label is for it.
const FieldContext = createContext<string | undefined>(undefined);

const labelIdOf = (id: string) => `${id}-label`;

// What a control gets from the field it's in. Without a field, it's named by `name`.
const useControl = (name: string) => {
  const id = useContext(FieldContext);
  return id ? { id } : { "aria-label": name };
};

// For one that a label can't be for, like a group of radio buttons.
const useControlGroup = (name: string) => {
  const id = useContext(FieldContext);
  return id ? { "aria-labelledby": labelIdOf(id) } : { "aria-label": name };
};

const useFieldLabel = () => {
  const id = useContext(FieldContext);
  return id ? { id: labelIdOf(id), htmlFor: id } : {};
};

export { FieldContext, useControl, useControlGroup, useFieldLabel };
