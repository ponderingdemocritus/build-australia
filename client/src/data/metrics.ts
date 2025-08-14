export interface Metric {
  id: string;
  name: string;
  description: string;
  currentValue: number | null;
  unit: string;
  trend: "up" | "down" | "stable";
  lastUpdated: string;
  source: string;
}

export const keyMetrics: Metric[] = [
  {
    id: "energy-cost",
    name: "Residential Electricity Prices",
    description: "National average residential electricity prices",
    currentValue: null,
    unit: "c/kWh",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "grid-composition",
    name: "Renewable Energy Share",
    description:
      "Percentage of total electricity generation from renewable sources",
    currentValue: null,
    unit: "%",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "housing",
    name: "Housing Affordability Ratio",
    description: "Median dwelling value to median household income ratio",
    currentValue: null,
    unit: "ratio",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "productivity",
    name: "Labour Productivity Growth",
    description: "Quarterly change in GDP per hour worked",
    currentValue: null,
    unit: "% quarterly",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "gdp-per-capita",
    name: "GDP per Capita",
    description: "GDP per person in US dollars",
    currentValue: null,
    unit: "USD",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "rd-spend",
    name: "R&D Investment Intensity",
    description: "Gross expenditure on R&D as percentage of GDP",
    currentValue: null,
    unit: "% of GDP",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "business-confidence",
    name: "Business Confidence",
    description: "NAB monthly business confidence survey index",
    currentValue: null,
    unit: "index points",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
  {
    id: "infrastructure-investment",
    name: "Infrastructure Worker Shortage",
    description: "Predicted shortage of infrastructure workers",
    currentValue: null,
    unit: "thousand workers",
    trend: "stable",
    lastUpdated: "Coming Soon",
    source: "Coming Soon",
  },
];

export const getMetricById = (id: string): Metric | undefined => {
  return keyMetrics.find((metric) => metric.id === id);
};

export const getMetricsByCategory = (
  category: "energy" | "housing" | "economy" | "innovation"
) => {
  const categoryMap: Record<string, string[]> = {
    energy: ["energy-cost", "grid-composition"],
    housing: ["housing"],
    economy: ["productivity", "gdp-per-capita", "business-confidence"],
    innovation: ["rd-spend", "infrastructure-investment"],
  };

  return keyMetrics.filter((metric) =>
    categoryMap[category]?.includes(metric.id)
  );
};
