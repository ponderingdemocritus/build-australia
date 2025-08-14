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
    if (value === null) return "Coming Soon";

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
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">{metric.name}</CardTitle>
        <CardDescription>{metric.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="text-3xl font-bold text-primary">
              {formatValue(metric.currentValue, metric.unit)}
            </div>
            <div className="text-sm text-muted-foreground">{metric.unit}</div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>→</span>
            <span>No data yet</span>
          </div>

          <div className="pt-4 border-t">
            <div className="text-xs text-muted-foreground">
              Source: {metric.source}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default MetricCard;
