import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./ui/chart";
import { Invention } from "../data/australian-inventions";

interface InventionDensityChartProps {
  inventions: Invention[];
}

interface DecadeData {
  decade: string;
  count: number;
  inventions: Invention[];
  rate: number; // inventions per year in that decade
  fill: string;
}

const chartConfig = {
  count: {
    label: "Inventions",
    color: "var(--chart-1)",
  },
  historical: {
    label: "Historical",
    color: "var(--chart-2)",
  },
  recent: {
    label: "Recent", 
    color: "var(--chart-1)",
  },
  current: {
    label: "Current",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

export function InventionDensityChart({
  inventions,
}: InventionDensityChartProps) {
  const decadeData = useMemo(() => {
    const decades: Record<string, Invention[]> = {};

    inventions.forEach((invention) => {
      const decade = Math.floor(invention.year / 10) * 10;
      const decadeKey = `${decade}s`;

      if (!decades[decadeKey]) {
        decades[decadeKey] = [];
      }
      decades[decadeKey].push(invention);
    });

    const currentDecade = Math.floor(new Date().getFullYear() / 10) * 10;

    const data: DecadeData[] = Object.entries(decades)
      .map(([decade, inventionList]) => {
        const decadeNum = parseInt(decade);
        const isCurrentDecade = decadeNum === currentDecade;
        const isRecent = decadeNum >= 1990;

        return {
          decade,
          count: inventionList.length,
          inventions: inventionList,
          rate: inventionList.length / 10, // per year
          fill: isCurrentDecade
            ? "var(--color-current)"
            : isRecent
            ? "var(--color-recent)"
            : "var(--color-historical)",
        };
      })
      .sort((a, b) => parseInt(a.decade) - parseInt(b.decade));

    return data;
  }, [inventions]);

  const maxCount = Math.max(...decadeData.map((d) => d.count));
  const recentDecades = decadeData.filter((d) => parseInt(d.decade) >= 1990);
  const historicalDecades = decadeData.filter((d) => parseInt(d.decade) < 1990);

  const recentAverage =
    recentDecades.reduce((sum, d) => sum + d.rate, 0) / recentDecades.length;
  const historicalAverage =
    historicalDecades.reduce((sum, d) => sum + d.rate, 0) /
    historicalDecades.length;

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Innovation Density Over Time</span>
          <div className="text-sm font-normal text-muted-foreground">
            Tracking Australian innovation patterns
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Bar Chart */}
        <div className="mb-6">
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart accessibilityLayer data={decadeData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="decade"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `${value}`}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(label) => `${label}`}
                    formatter={(value, name, item) => [
                      `${value} inventions (${item.payload?.rate?.toFixed(
                        1
                      )} per year)`,
                      "Count",
                    ]}
                  />
                }
              />
              <Bar dataKey="count" fillOpacity={0.8} radius={4} />
            </BarChart>
          </ChartContainer>

          {/* Y-axis label */}
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Number of Inventions per Decade</span>
            <span>Peak: {maxCount} inventions</span>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2 text-sm">Key Insights:</h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>
              • Peak innovation period:{" "}
              {decadeData.find((d) => d.count === maxCount)?.decade} ({maxCount}{" "}
              major inventions)
            </li>
            <li>
              •{" "}
              {recentAverage > historicalAverage
                ? "Australia is innovating faster in recent decades"
                : "Innovation density has decreased in recent decades"}
            </li>
            <li>
              • Modern innovations focus more on digital technology and medical
              breakthroughs
            </li>
            <li>
              • Early inventions were primarily agricultural and industrial
              solutions
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
