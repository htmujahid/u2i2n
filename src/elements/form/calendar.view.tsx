import { Calendar } from "@/components/ui/calendar";
import type { ElementViewProps } from "@/editor/react/index.ts";
import type { calendar } from "./calendar.ts";

// The day that's picked, in the form the calendar takes.
const today = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

function CalendarView({ props, attributes }: ElementViewProps<typeof calendar>) {
  return (
    <Calendar
      {...attributes}
      defaultValue={today()}
      months={Number(props.months)}
      captionLayout={props.caption}
    />
  );
}

export { CalendarView };
