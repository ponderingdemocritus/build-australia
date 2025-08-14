import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Metric } from "../data/metrics";

interface MetricCardProps {
  metric: Metric;
}

function MetricCard({ metric }: MetricCardProps) {
  const formatValue = (value: number | null, unit: string) => {
    if (value === null) return "—";

    if (unit === "AUD" || unit === "USD") {
      return new Intl.NumberFormat("en-AU", {
        style: "currency",
        currency: unit,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    }

    return value.toLocaleString("en-AU", {
      minimumFractionDigits:
        unit.includes("%") || unit.includes("ratio") ? 1 : 0,
      maximumFractionDigits: unit.includes("ratio") ? 1 : 2,
    });
  };

  return (
    <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow duration-300 bg-card/50 backdrop-blur">
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-medium tracking-tight">
          {metric.name}
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed mt-2">
          {metric.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-baseline gap-2">
            <div className="text-4xl font-light tracking-tight">
              {formatValue(metric.currentValue, metric.unit)}
            </div>
            <div className="text-sm text-muted-foreground font-light">
              {metric.unit}
            </div>
          </div>

          {metric.currentValue === null && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-xs font-medium text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
              Data pending
            </div>
          )}

          <div className="pt-6 border-t border-border/50">
            <div className="text-xs text-muted-foreground/70 font-light">
              {metric.source}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default MetricCard;
