import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { PROJECTS_BY_SLUG } from "../../data/projects-registry";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  Legend,
} from "recharts";

type MiniSeriesPoint = { month: string; alignment: number };

interface Politician {
  id: string;
  name: string;
  party: string;
  electorate: string;
  alignmentScore: number; // overall alignment score
  attendanceRate: number; // % votes attended
  series: MiniSeriesPoint[]; // monthly alignment
}

const POLITICIANS: Politician[] = [
  {
    id: "anthony-albanese",
    name: "Anthony Albanese",
    party: "ALP",
    electorate: "Grayndler (NSW)",
    alignmentScore: 86,
    attendanceRate: 93,
    series: [
      { month: "Jan", alignment: 84 },
      { month: "Feb", alignment: 85 },
      { month: "Mar", alignment: 87 },
      { month: "Apr", alignment: 86 },
      { month: "May", alignment: 88 },
      { month: "Jun", alignment: 86 },
    ],
  },
  {
    id: "peter-dutton",
    name: "Peter Dutton",
    party: "LNP",
    electorate: "Dickson (QLD)",
    alignmentScore: 81,
    attendanceRate: 95,
    series: [
      { month: "Jan", alignment: 80 },
      { month: "Feb", alignment: 79 },
      { month: "Mar", alignment: 82 },
      { month: "Apr", alignment: 81 },
      { month: "May", alignment: 83 },
      { month: "Jun", alignment: 81 },
    ],
  },
  {
    id: "penny-wong",
    name: "Penny Wong",
    party: "ALP",
    electorate: "South Australia (SA)",
    alignmentScore: 89,
    attendanceRate: 92,
    series: [
      { month: "Jan", alignment: 88 },
      { month: "Feb", alignment: 89 },
      { month: "Mar", alignment: 90 },
      { month: "Apr", alignment: 89 },
      { month: "May", alignment: 90 },
      { month: "Jun", alignment: 89 },
    ],
  },
  {
    id: "david-pocock",
    name: "David Pocock",
    party: "Independent",
    electorate: "ACT (ACT)",
    alignmentScore: 78,
    attendanceRate: 97,
    series: [
      { month: "Jan", alignment: 76 },
      { month: "Feb", alignment: 77 },
      { month: "Mar", alignment: 79 },
      { month: "Apr", alignment: 78 },
      { month: "May", alignment: 80 },
      { month: "Jun", alignment: 79 },
    ],
  },
];

export const Route = createFileRoute("/projects/politician-tracker")({
  component: PoliticianTracker,
});

function PoliticianTracker() {
  const project = PROJECTS_BY_SLUG["politician-tracker"];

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
            <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
              Example
            </span>
            <Link to="/projects">
              <Button variant="secondary">Back to Projects</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POLITICIANS.map((p) => (
            <Card key={p.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div>
                    <div className="text-xl">{p.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {p.party} • {p.electorate}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">
                      Alignment
                    </div>
                    <div className="text-2xl font-semibold">
                      {p.alignmentScore}%
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-muted/40 p-3 rounded-md">
                    <div className="text-xs text-muted-foreground">
                      Votes attended
                    </div>
                    <div className="text-lg font-medium">
                      {p.attendanceRate}%
                    </div>
                  </div>
                  <div className="bg-muted/40 p-3 rounded-md">
                    <div className="text-xs text-muted-foreground">
                      Last 6 months avg
                    </div>
                    <div className="text-lg font-medium">
                      {Math.round(
                        p.series.reduce((s, x) => s + x.alignment, 0) /
                          p.series.length
                      )}
                      %
                    </div>
                  </div>
                </div>

                <div className="h-[160px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={p.series}
                      margin={{ top: 8, right: 16, bottom: 8, left: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[60, 100]} />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="alignment"
                        name="Alignment %"
                        fill="#2563eb"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 text-xs text-muted-foreground">
                  Data is illustrative for demonstration only.
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
