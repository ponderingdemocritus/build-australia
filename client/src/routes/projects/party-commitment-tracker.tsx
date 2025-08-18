import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";
import { PROJECTS_BY_SLUG } from "../../data/projects-registry";
import { BarChart, CartesianGrid, XAxis, YAxis, Bar } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "../../components/ui/chart";

type CommitmentStatus = "Delivered" | "In Progress" | "Broken" | "Not Started";

interface Commitment {
  id: string;
  title: string;
  category: string;
  status: CommitmentStatus;
  analysis: string;
  target?: string;
}

interface Party {
  id: string;
  name: string;
  color: string;
  commitments: Commitment[]; // 10 items
}

const PARTIES: Party[] = [
  {
    id: "alp",
    name: "Labor",
    color: "hsl(var(--chart-1))",
    commitments: [
      {
        id: "alp-1",
        title: "Build 1.2m homes in 5 years",
        category: "Housing",
        status: "In Progress",
        analysis: "NHFIC pipeline expanding; approvals lagging target pace.",
        target: "2029",
      },
      {
        id: "alp-2",
        title: "Reduce GP out-of-pocket costs",
        category: "Health",
        status: "Delivered",
        analysis: "Bulk-billing incentives lifted; coverage up across regions.",
      },
      {
        id: "alp-3",
        title: "Net zero 2050 with 2030 interim target",
        category: "Climate",
        status: "In Progress",
        analysis:
          "RE build accelerating; coal share falling but grid constraints persist.",
        target: "2030",
      },
      {
        id: "alp-4",
        title: "Upgrade NBN fibre access",
        category: "Infrastructure",
        status: "In Progress",
        analysis: "New fibre passes added; regional rollout ongoing.",
      },
      {
        id: "alp-5",
        title: "Boost TAFE places",
        category: "Education",
        status: "Delivered",
        analysis: "Fee‑free places expanded; enrolments above baseline.",
      },
      {
        id: "alp-6",
        title: "EV charging network",
        category: "Transport",
        status: "In Progress",
        analysis: "Public chargers doubled since 2023; highway gaps remain.",
      },
      {
        id: "alp-7",
        title: "Childcare affordability",
        category: "Family",
        status: "Delivered",
        analysis: "Childcare subsidy lifted; median daily cost growth slowed.",
      },
      {
        id: "alp-8",
        title: "Productivity reforms package",
        category: "Economy",
        status: "Not Started",
        analysis: "Roadmap announced; detailed measures pending.",
      },
      {
        id: "alp-9",
        title: "Government procurement transparency",
        category: "Governance",
        status: "In Progress",
        analysis: "Tender API pilot live; supplier disclosures phased in.",
      },
      {
        id: "alp-10",
        title: "National skills visa streamlining",
        category: "Migration",
        status: "In Progress",
        analysis: "Processing times improved; new skills list in consultation.",
      },
    ],
  },
  {
    id: "lnp",
    name: "Coalition",
    color: "hsl(var(--chart-2))",
    commitments: [
      {
        id: "lnp-1",
        title: "Lower energy bills via firming",
        category: "Energy",
        status: "In Progress",
        analysis: "Gas capacity tenders announced; price relief mixed.",
      },
      {
        id: "lnp-2",
        title: "Company tax simplification",
        category: "Economy",
        status: "Not Started",
        analysis: "Consultation flagged; legislation not introduced.",
      },
      {
        id: "lnp-3",
        title: "Faster housing approvals",
        category: "Housing",
        status: "In Progress",
        analysis: "With states: median approval days trending down modestly.",
      },
      {
        id: "lnp-4",
        title: "Strengthen borders & integrity",
        category: "Home Affairs",
        status: "Delivered",
        analysis: "Compliance funding restored; removal backlog reduced.",
      },
      {
        id: "lnp-5",
        title: "Road & regional rail upgrades",
        category: "Infrastructure",
        status: "In Progress",
        analysis: "Several projects re‑scoped; delivery underway.",
      },
      {
        id: "lnp-6",
        title: "Small business cost relief",
        category: "SME",
        status: "In Progress",
        analysis: "Instant asset write‑off extended; energy rebates applied.",
      },
      {
        id: "lnp-7",
        title: "School standards uplift",
        category: "Education",
        status: "Not Started",
        analysis: "National plan proposed; negotiations ongoing.",
      },
      {
        id: "lnp-8",
        title: "Hospital wait time reduction",
        category: "Health",
        status: "Broken",
        analysis: "Elective surgery delays remain above pre‑COVID baseline.",
      },
      {
        id: "lnp-9",
        title: "Technology visas expansion",
        category: "Migration",
        status: "Delivered",
        analysis: "Processing streamlined for priority sectors.",
      },
      {
        id: "lnp-10",
        title: "Government digital identity",
        category: "GovTech",
        status: "In Progress",
        analysis: "Legislation in Senate; agency onboarding staged.",
      },
    ],
  },
  {
    id: "greens",
    name: "Greens",
    color: "hsl(var(--chart-3))",
    commitments: [
      {
        id: "gr-1",
        title: "100% renewables by 2035",
        category: "Climate",
        status: "In Progress",
        analysis:
          "Rooftop & utility‑scale growth strong; storage pace needs lift.",
      },
      {
        id: "gr-2",
        title: "Affordable housing build program",
        category: "Housing",
        status: "In Progress",
        analysis: "Build‑to‑rent social projects funded in principle.",
      },
      {
        id: "gr-3",
        title: "Free TAFE & uni for priority fields",
        category: "Education",
        status: "Not Started",
        analysis: "Costings released; no federal agreement.",
      },
      {
        id: "gr-4",
        title: "Public transport investment surge",
        category: "Transport",
        status: "In Progress",
        analysis: "Urban rail planning support increased.",
      },
      {
        id: "gr-5",
        title: "Dental into Medicare phase‑in",
        category: "Health",
        status: "Not Started",
        analysis: "Working group formed; scope undecided.",
      },
      {
        id: "gr-6",
        title: "Stronger environmental approvals",
        category: "Environment",
        status: "Delivered",
        analysis: "EPBC reforms passed with expanded offsets.",
      },
      {
        id: "gr-7",
        title: "Ban new coal & gas",
        category: "Energy",
        status: "Broken",
        analysis: "Several new projects approved with conditions.",
      },
      {
        id: "gr-8",
        title: "Rental protections & caps",
        category: "Housing",
        status: "In Progress",
        analysis: "Negotiations with states; some caps trialled locally.",
      },
      {
        id: "gr-9",
        title: "Community battery roll‑out",
        category: "Energy",
        status: "Delivered",
        analysis: "Pilot batteries online across metro suburbs.",
      },
      {
        id: "gr-10",
        title: "Strengthen political donations rules",
        category: "Governance",
        status: "In Progress",
        analysis: "Lower thresholds proposed; transparency bill drafted.",
      },
    ],
  },
  {
    id: "ind",
    name: "Independents",
    color: "hsl(var(--chart-4))",
    commitments: [
      {
        id: "ind-1",
        title: "Integrity commission resourcing",
        category: "Governance",
        status: "Delivered",
        analysis: "Budget uplift secured; reporting cadence improved.",
      },
      {
        id: "ind-2",
        title: "Audit large procurements",
        category: "Governance",
        status: "In Progress",
        analysis: "ANAO special audits underway for 3 agencies.",
      },
      {
        id: "ind-3",
        title: "Local manufacturing pilots",
        category: "Industry",
        status: "In Progress",
        analysis: "Two precinct pilots funded; evaluation framework set.",
      },
      {
        id: "ind-4",
        title: "Transparency for political ads",
        category: "Democracy",
        status: "In Progress",
        analysis: "ACMA registry design in consultation.",
      },
      {
        id: "ind-5",
        title: "Urban heat mitigation",
        category: "Cities",
        status: "Delivered",
        analysis: "Greening grants allocated to LGAs with heat hotspots.",
      },
      {
        id: "ind-6",
        title: "Digital government SLAs",
        category: "GovTech",
        status: "Not Started",
        analysis: "Standards paper released; agency SLAs pending.",
      },
      {
        id: "ind-7",
        title: "STEM teacher scholarships",
        category: "Education",
        status: "In Progress",
        analysis: "Scholarship round launched; placements filling.",
      },
      {
        id: "ind-8",
        title: "EV incentives extension",
        category: "Transport",
        status: "In Progress",
        analysis: "State programs extended; FBT exemptions retained.",
      },
      {
        id: "ind-9",
        title: "Regional healthcare boost",
        category: "Health",
        status: "Broken",
        analysis: "Workforce shortages persist; targets missed in 6 regions.",
      },
      {
        id: "ind-10",
        title: "Open budgeting dashboards",
        category: "Finance",
        status: "Delivered",
        analysis: "Budget execution dashboard live and updated monthly.",
      },
    ],
  },
];

export const Route = createFileRoute("/projects/party-commitment-tracker")({
  component: PartyCommitmentTracker,
});

function PartyCommitmentTracker() {
  const project = PROJECTS_BY_SLUG["party-commitment-tracker"];
  const [selectedPartyId, setSelectedPartyId] = useState<string>(PARTIES[0].id);

  const selectedParty = useMemo(
    () => PARTIES.find((p) => p.id === selectedPartyId) ?? PARTIES[0],
    [selectedPartyId]
  );

  const chartConfig = {
    delivered: {
      label: "Delivered",
      color: "var(--chart-1)",
    },
    inProgress: {
      label: "In Progress",
      color: "var(--chart-2)",
    },
    notStarted: {
      label: "Not Started",
      color: "var(--chart-3)",
    },
    broken: {
      label: "Broken",
      color: "var(--chart-4)",
    },
  } satisfies ChartConfig;

  const statusOrder: CommitmentStatus[] = [
    "Delivered",
    "In Progress",
    "Not Started",
    "Broken",
  ];

  const summary = useMemo(() => {
    const counts: Record<CommitmentStatus, number> = {
      Delivered: 0,
      "In Progress": 0,
      Broken: 0,
      "Not Started": 0,
    };
    selectedParty.commitments.forEach((c) => {
      counts[c.status] += 1;
    });
    const total = selectedParty.commitments.length;
    const deliveredRate = Math.round((counts["Delivered"] / total) * 100);
    return { counts, total, deliveredRate };
  }, [selectedParty]);

  const stackedData = useMemo(() => {
    const counts = {
      "Delivered": 0,
      "In Progress": 0,
      "Not Started": 0,
      "Broken": 0,
    };
    
    selectedParty.commitments.forEach((c) => {
      counts[c.status] += 1;
    });

    const row = {
      label: selectedParty.name,
      delivered: counts["Delivered"],
      inProgress: counts["In Progress"],
      notStarted: counts["Not Started"],
      broken: counts["Broken"],
    };
    
    return [row];
  }, [selectedParty]);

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
            <span className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full">
              Example
            </span>
            <Link to="/projects">
              <Button variant="secondary">Back to Projects</Button>
            </Link>
          </div>
        </div>

        {/* Party selector */}
        <div className="flex flex-wrap gap-2">
          {PARTIES.map((p) => (
            <Button
              key={p.id}
              variant={p.id === selectedPartyId ? "default" : "secondary"}
              onClick={() => setSelectedPartyId(p.id)}
            >
              {p.name}
            </Button>
          ))}
        </div>

        {/* Summary + Mini chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Delivery Summary — {selectedParty.name}</span>
              <span className="text-sm text-muted-foreground">
                Delivered rate: {summary.deliveredRate}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="space-y-2">
                {statusOrder.map((s) => (
                  <div
                    key={s}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{s}</span>
                    <span className="font-medium">{summary.counts[s]}</span>
                  </div>
                ))}
              </div>
              <div className="md:col-span-2">
                <ChartContainer
                  config={chartConfig}
                  className="min-h-[180px] w-full"
                >
                  <BarChart data={stackedData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="label"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <YAxis
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar
                      dataKey="delivered"
                      stackId="a"
                      fill="var(--color-delivered)"
                      fillOpacity={0.8}
                    />
                    <Bar
                      dataKey="inProgress"
                      stackId="a"
                      fill="var(--color-inProgress)"
                      fillOpacity={0.8}
                    />
                    <Bar
                      dataKey="notStarted"
                      stackId="a"
                      fill="var(--color-notStarted)"
                      fillOpacity={0.8}
                    />
                    <Bar
                      dataKey="broken"
                      stackId="a"
                      fill="var(--color-broken)"
                      fillOpacity={0.8}
                    />
                  </BarChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Commitments list */}
        <div>
          <h2 className="text-xl font-semibold mb-3">
            Commitments ({selectedParty.commitments.length})
          </h2>
          <div className="space-y-3">
            {selectedParty.commitments.map((c) => (
              <Card key={c.id} className="">
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium">{c.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Category: {c.category}
                        {c.target ? ` • Target: ${c.target}` : ""}
                      </div>
                      <div className="text-sm mt-2 text-muted-foreground">
                        {c.analysis}
                      </div>
                    </div>
                    <span className={statusBadgeClass(c.status)}>
                      {c.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-2" />
        <div className="text-xs text-muted-foreground">
          All data is illustrative and for demonstration purposes only.
        </div>
      </div>
    </div>
  );
}

function statusBadgeClass(status: CommitmentStatus): string {
  switch (status) {
    case "Delivered":
      return "bg-primary/10 text-primary text-xs px-2 py-1 rounded-full whitespace-nowrap";
    case "In Progress":
      return "bg-chart-2/10 text-chart-2 text-xs px-2 py-1 rounded-full whitespace-nowrap";
    case "Broken":
      return "bg-destructive/10 text-destructive text-xs px-2 py-1 rounded-full whitespace-nowrap";
    default:
      return "bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full whitespace-nowrap";
  }
}
