import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useViewState, type ElementViewProps } from "@/editor/react/index.ts";
import { rowsOf } from "../lines.ts";
import type { chart } from "./chart.ts";

const colorOf = (index: number) => `var(--chart-${(index % 5) + 1})`;

// Column names can be anything, so the series are called by their place.
const readData = (text: string) => {
  const [names = [], ...rows] = rowsOf(text);
  const series = names.slice(1).map((label, index) => ({ key: `series-${index}`, label }));
  const points = rows.map(([name = "", ...values]) => ({
    name,
    ...Object.fromEntries(series.map(({ key }, index) => [key, Number(values[index]) || 0])),
  }));
  return { series, points };
};

type ChartData = ReturnType<typeof readData> & { legend: React.ReactNode };

const tooltip = <ChartTooltip content={<ChartTooltipContent />} />;
const axes = [
  <CartesianGrid key="grid" vertical={false} />,
  <XAxis key="axis" dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />,
];

// Drawn at once, so a thumbnail or a changed number doesn't show an empty chart first.
const still = { isAnimationActive: false };

const charts = {
  bar: ({ series, points, legend }: ChartData) => (
    <BarChart accessibilityLayer data={points}>
      {axes}
      {tooltip}
      {legend}
      {series.map(({ key }) => (
        <Bar key={key} {...still} dataKey={key} fill={`var(--color-${key})`} />
      ))}
    </BarChart>
  ),
  line: ({ series, points, legend }: ChartData) => (
    <LineChart accessibilityLayer data={points} margin={{ left: 12, right: 12 }}>
      {axes}
      {tooltip}
      {legend}
      {series.map(({ key }) => (
        <Line
          key={key}
          {...still}
          type="monotone"
          dataKey={key}
          stroke={`var(--color-${key})`}
          strokeWidth={2}
          dot={false}
        />
      ))}
    </LineChart>
  ),
  area: ({ series, points, legend }: ChartData) => (
    <AreaChart accessibilityLayer data={points} margin={{ left: 12, right: 12 }}>
      {axes}
      {tooltip}
      {legend}
      {series.map(({ key }) => (
        <Area
          key={key}
          {...still}
          type="monotone"
          dataKey={key}
          stackId="all"
          stroke={`var(--color-${key})`}
          fill={`var(--color-${key})`}
          fillOpacity={0.4}
        />
      ))}
    </AreaChart>
  ),
  // One series, with a slice per point.
  pie: ({ points, legend }: ChartData) => (
    <PieChart accessibilityLayer>
      <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="slice" />} />
      {legend}
      <Pie
        {...still}
        data={points.map((point, index) => ({
          ...point,
          slice: `slice-${index}`,
          fill: colorOf(index),
        }))}
        dataKey="series-0"
        nameKey="slice"
      />
    </PieChart>
  ),
};

function ChartView({ props, attributes }: ElementViewProps<typeof chart>) {
  const { mode } = useViewState();
  const { series, points } = readData(props.data);
  const names =
    props.type === "pie"
      ? points.map(({ name }, index) => ({ key: `slice-${index}`, label: name }))
      : series;
  const config: ChartConfig = Object.fromEntries(
    names.map(({ key, label }, index) => [key, { label, color: colorOf(index) }]),
  );
  const legend = props.legend && (
    <ChartLegend
      content={<ChartLegendContent nameKey={props.type === "pie" ? "slice" : undefined} />}
    />
  );
  return (
    <ChartContainer
      {...attributes}
      config={config}
      // A thumbnail is measured before the chart has its size.
      initialDimension={mode === "thumbnail" ? { width: 160, height: 90 } : undefined}
      className="w-full"
    >
      {charts[props.type]({ series, points, legend })}
    </ChartContainer>
  );
}

export { ChartView };
