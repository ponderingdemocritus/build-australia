import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PROJECTS_BY_SLUG, ProjectConfig } from "../../data/projects-registry";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "../../components/ui/chart";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const project: ProjectConfig | undefined = PROJECTS_BY_SLUG[slug];

  if (!project) {
    throw notFound({ resetScroll: true });
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
            <p className="text-muted-foreground max-w-3xl">
              {project.description}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={
                project.status === "Live"
                  ? "bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
                  : project.status === "Example"
                  ? "bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full"
                  : "bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full"
              }
            >
              {project.status}
            </span>
            <Link to="/projects">
              <Button variant="secondary">Back to Projects</Button>
            </Link>
          </div>
        </div>

        {project.chart && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{project.chart.heading}</span>
                {project.chart.subheading && (
                  <span className="text-sm font-normal text-muted-foreground">
                    {project.chart.subheading}
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderChart(project)}
              {project.chart.notes && project.chart.notes.length > 0 && (
                <div className="mt-4 text-sm text-muted-foreground">
                  {project.chart.notes.map((n, i) => (
                    <div key={i}>• {n}</div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Card className="bg-muted/50">
          <CardContent className="py-6">
            <h3 className="font-semibold mb-2">What this project could do</h3>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function renderChart(project: ProjectConfig) {
  const c = project.chart!;
  
  // Create chart config with theme colors
  const chartConfig: ChartConfig = {};
  const themeColors = [
    "var(--chart-1)",
    "var(--chart-2)", 
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];
  
  // Configure series or default keys
  if (c.series) {
    c.series.forEach((series, index) => {
      chartConfig[series.key] = {
        label: series.name,
        color: series.color || themeColors[index % themeColors.length],
      };
    });
  } else {
    const defaultKey = c.yKey || "value";
    chartConfig[defaultKey] = {
      label: defaultKey,
      color: themeColors[0],
    };
  }

  switch (c.type) {
    case "line": {
      const lines = (
        c.series && c.series.length > 0
          ? c.series
          : [{ key: c.yKey || "value", name: c.yKey || "Value" }]
      ).map((s) => (
        <Line
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.name}
          stroke={`var(--color-${s.key})`}
          strokeWidth={2}
          dot={false}
        />
      ));
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <LineChart data={c.data}>
            <CartesianGrid vertical={false} />
            <XAxis 
              dataKey={c.xKey || "year"}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {lines}
          </LineChart>
        </ChartContainer>
      );
    }
    case "bar": {
      const dataKey = c.yKey || (c.series?.[0].key ?? "value");
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <BarChart data={c.data}>
            <CartesianGrid vertical={false} />
            <XAxis 
              dataKey={c.xKey || "label"}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey={dataKey}
              fill={`var(--color-${dataKey})`}
              fillOpacity={0.8}
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      );
    }
    case "area": {
      const areas = (
        c.series && c.series.length > 0
          ? c.series
          : [{ key: c.yKey || "value", name: c.yKey || "Value" }]
      ).map((s) => (
        <Area
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.name}
          stroke={`var(--color-${s.key})`}
          fill={`var(--color-${s.key})`}
          fillOpacity={0.25}
        />
      ));
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <AreaChart data={c.data}>
            <CartesianGrid vertical={false} />
            <XAxis 
              dataKey={c.xKey || "year"}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {areas}
          </AreaChart>
        </ChartContainer>
      );
    }
    case "stackedBar": {
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <BarChart data={c.data}>
            <CartesianGrid vertical={false} />
            <XAxis 
              dataKey={c.xKey || "label"}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {(c.series || []).map((s) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                stackId="a"
                fill={`var(--color-${s.key})`}
                fillOpacity={0.8}
                radius={[0, 0, 4, 4]}
              />
            ))}
          </BarChart>
        </ChartContainer>
      );
    }
    case "pie": {
      // For pie charts, add data items to config
      c.data.forEach((item: any, index: number) => {
        const key = item.name || `item-${index}`;
        chartConfig[key] = {
          label: item.name || `Item ${index + 1}`,
          color: themeColors[index % themeColors.length],
        };
      });
      
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Pie
              data={c.data}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {c.data.map((entry: any, i: number) => (
                <Cell key={i} fill={`var(--color-${entry.name || `item-${i}`})`} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      );
    }
    case "composed": {
      return (
        <ChartContainer config={chartConfig} className="min-h-[360px] w-full">
          <ComposedChart data={c.data}>
            <CartesianGrid vertical={false} />
            <XAxis 
              dataKey={c.xKey || "year"}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            {(c.series || []).map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name}
                stroke={`var(--color-${s.key})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </ComposedChart>
        </ChartContainer>
      );
    }
    default:
      return null;
  }
}
