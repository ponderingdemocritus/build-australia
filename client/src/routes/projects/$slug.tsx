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
  Tooltip,
  Legend,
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
  ResponsiveContainer,
} from "recharts";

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
                  ? "bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
                  : project.status === "Example"
                  ? "bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full"
                  : "bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full"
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
              <div className="h-[360px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {renderChart(project)}
                </ResponsiveContainer>
              </div>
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
  const colors = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#0ea5e9",
  ];

  switch (c.type) {
    case "line": {
      const lines = (
        c.series && c.series.length > 0
          ? c.series
          : [{ key: c.yKey || "value", name: c.yKey || "Value" }]
      ).map((s, i) => (
        <Line
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.name}
          stroke={s.color || colors[i % colors.length]}
          strokeWidth={2}
          dot={false}
        />
      ));
      return (
        <LineChart
          data={c.data}
          margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={c.xKey || "year"} />
          <YAxis />
          <Tooltip />
          <Legend />
          {lines}
        </LineChart>
      );
    }
    case "bar": {
      return (
        <BarChart
          data={c.data}
          margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={c.xKey || "label"} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey={c.yKey || (c.series?.[0].key ?? "value")}
            fill={colors[0]}
          />
        </BarChart>
      );
    }
    case "area": {
      const areas = (
        c.series && c.series.length > 0
          ? c.series
          : [{ key: c.yKey || "value", name: c.yKey || "Value" }]
      ).map((s, i) => (
        <Area
          key={s.key}
          type="monotone"
          dataKey={s.key}
          name={s.name}
          stroke={s.color || colors[i % colors.length]}
          fill={s.color || colors[i % colors.length]}
          fillOpacity={0.25}
        />
      ));
      return (
        <AreaChart
          data={c.data}
          margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={c.xKey || "year"} />
          <YAxis />
          <Tooltip />
          <Legend />
          {areas}
        </AreaChart>
      );
    }
    case "stackedBar": {
      return (
        <BarChart
          data={c.data}
          margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={c.xKey || "label"} />
          <YAxis />
          <Tooltip />
          <Legend />
          {(c.series || []).map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              stackId="a"
              fill={s.color || colors[i % colors.length]}
            />
          ))}
        </BarChart>
      );
    }
    case "pie": {
      return (
        <PieChart>
          <Tooltip />
          <Legend />
          <Pie
            data={c.data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {c.data.map((_: any, i: number) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      );
    }
    case "composed": {
      return (
        <ComposedChart
          data={c.data}
          margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={c.xKey || "year"} />
          <YAxis />
          <Tooltip />
          <Legend />
          {(c.series || []).map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={s.color || colors[i % colors.length]}
              dot={false}
            />
          ))}
        </ComposedChart>
      );
    }
    default:
      return null;
  }
}
